/**
 * Cloudflare Worker Proxy untuk Gemini API
 * Repository: https://github.com/mykhrll/simulasi-cat-bkn
 */

const ALLOWED_ORIGINS = [
  'https://mykhrll.github.io',
  'https://simulasi-cat-bkn.github.io',
  'http://localhost:5500',
  'http://127.0.0.1:5500',
  'http://localhost:8766',
  'http://127.0.0.1:8766'
];

const RATE_LIMIT_WINDOW_MS = 60000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 30;
const MAX_REQUEST_BYTES = 256 * 1024;

// In-memory rate limiting (per worker instance)
const rateLimiter = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const windowStart = Math.floor(now / RATE_LIMIT_WINDOW_MS) * RATE_LIMIT_WINDOW_MS;
  const key = `${ip}-${windowStart}`;

  const count = rateLimiter.get(key) || 0;
  if (count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  rateLimiter.set(key, count + 1);

  // Cleanup old entries
  if (rateLimiter.size > 1000) {
    for (const k of rateLimiter.keys()) {
      if (!k.endsWith(`-${windowStart}`)) rateLimiter.delete(k);
    }
  }
  return true;
}

function getCorsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY'
  };
}

async function handleGeminiRequest(body, apiKey) {
  const apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
  const fullUrl = `${apiUrl}?key=${encodeURIComponent(apiKey)}`;

  return await fetch(fullUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';

    if (!ALLOWED_ORIGINS.includes(origin)) {
      return new Response('Origin not allowed', { status: 403, headers: { Vary: 'Origin' } });
    }

    const corsHeaders = getCorsHeaders(origin);

    // Handle CORS preflight OPTIONS request
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== 'POST') {
      return new Response('Method Not Allowed', { status: 405, headers: corsHeaders });
    }

    // Check API Key in env
    const apiKey = env.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: 'GEMINI_API_KEY secret is not set on worker environment' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Rate limiting check
    const clientIP = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (!checkRateLimit(clientIP)) {
      return new Response(
        JSON.stringify({ error: 'Rate limit exceeded. Please try again in a minute.' }),
        { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    try {
      const contentLength = Number(request.headers.get('Content-Length') || 0);
      if (contentLength > MAX_REQUEST_BYTES) {
        return new Response(
          JSON.stringify({ error: 'Request body is too large' }),
          { status: 413, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      const rawBody = await request.text();
      if (new TextEncoder().encode(rawBody).byteLength > MAX_REQUEST_BYTES) {
        return new Response(
          JSON.stringify({ error: 'Request body is too large' }),
          { status: 413, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      let body;
      try {
        body = JSON.parse(rawBody);
      } catch {
        return new Response(
          JSON.stringify({ error: 'Invalid JSON body' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Validate payload
      if (!body || !body.contents || !Array.isArray(body.contents)) {
        return new Response(
          JSON.stringify({ error: 'Invalid payload: missing contents array' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Call Gemini API using secret key
      const geminiResponse = await handleGeminiRequest(body, apiKey);
      const geminiData = await geminiResponse.text();

      return new Response(geminiData, {
        status: geminiResponse.status,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json'
        }
      });

    } catch (error) {
      return new Response(
        JSON.stringify({ error: 'Proxy error', details: error.message || 'Unknown error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
  }
};