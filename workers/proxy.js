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
const SSCASN_TIMELINE_API = 'https://api-rekrutmen.bkn.go.id/portal/api/tahapan';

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
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY'
  };
}

function formatStageDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || '');
  if (!match) return '';
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(date);
}

function formatStageRange(start, end) {
  const startDate = formatStageDate(start);
  const endDate = formatStageDate(end);
  if (!startDate || !endDate) return 'Tanggal belum diumumkan';
  const startYear = start.slice(0, 4);
  const endYear = end.slice(0, 4);
  return `${startDate}–${endDate} ${endYear}`;
}

function describeStage(name) {
  if (name === 'Pendaftaran') {
    return 'Pendaftaran, pembuatan akun, pemilihan formasi, unggah dokumen, dan verifikasi liveness mengikuti alur portal SSCASN serta ketentuan instansi. Portal tidak memisahkan tanggal liveness.';
  }
  if (name === 'Pengumuman Lowongan') {
    return 'Periksa rincian formasi, persyaratan, dan pengumuman instansi pusat atau daerah melalui portal SSCASN.';
  }
  if (name.includes('Masa Sanggah')) {
    return 'Ajukan sanggah melalui akun SSCASN sesuai ketentuan dan batas waktu yang diumumkan instansi.';
  }
  if (name.includes('Seleksi Administrasi')) {
    return 'Periksa status dan hasil seleksi administrasi pada akun SSCASN serta pengumuman instansi.';
  }
  return 'Jadwal resmi nasional dari data SSCASN BKN. Periksa akun SSCASN dan pengumuman instansi untuk instruksi rinci.';
}

function stageStatus(name) {
  if (name.startsWith('Pengumuman')) return 'PENGUMUMAN';
  if (name === 'Pendaftaran') return 'PENDAFTARAN';
  if (name.startsWith('Masa Sanggah')) return 'MASA SANGGAH';
  if (name.startsWith('Pelaksanaan')) return 'PELAKSANAAN';
  if (name === 'Pengisian DRH') return 'PEMBERKASAN';
  return 'TAHAPAN RESMI';
}

async function fetchOfficialTimeline(apiKey) {
  try {
    const response = await fetch(SSCASN_TIMELINE_API, {
      headers: {
        Accept: 'application/json',
        Origin: 'https://sscasn.bkn.go.id',
        Referer: 'https://sscasn.bkn.go.id/'
      },
      cf: { cacheTtl: 60, cacheEverything: true }
    });
    if (!response.ok) throw new Error(`SSCASN API returned ${response.status}`);

    const payload = await response.json();
    const records = (Array.isArray(payload.data) ? payload.data : []).filter(record =>
      record.event_nama === 'Seleksi CASN Nasional 2026' &&
      record.jenis_pengadaan_nama === 'CPNS' &&
      Array.isArray(record.rekrutmen_tahapan)
    );
    if (records.length === 0) throw new Error('National CPNS timeline was not found');

    const stagesByName = new Map();
    for (const record of records) {
      for (const stage of record.rekrutmen_tahapan) {
        const name = String(stage.nama || '').replace(/\s+/g, ' ').trim();
        if (!name) continue;
        if (!stagesByName.has(name)) stagesByName.set(name, new Map());
        const dateKey = `${stage.tanggal_mulai || ''}|${stage.tanggal_akhir || ''}`;
        const variants = stagesByName.get(name);
        const current = variants.get(dateKey) || { stage, count: 0 };
        current.count++;
        variants.set(dateKey, current);
      }
    }

    const officialStages = [...stagesByName.entries()].map(([name, variants]) => {
      const selected = [...variants.values()].sort((left, right) => right.count - left.count)[0].stage;
      return { name, stage: selected };
    }).sort((left, right) => (left.stage.urutan || 0) - (right.stage.urutan || 0));

    const timeline = officialStages.map(({ name, stage }) => ({
      date: formatStageRange(stage.tanggal_mulai, stage.tanggal_akhir),
      status: stageStatus(name),
      title: name === 'Pendaftaran' ? 'Pendaftaran, Pembuatan Akun & Verifikasi Liveness' : name,
      desc: describeStage(name)
    }));

    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date());
    const upcoming = officialStages.filter(({ stage }) => (stage.tanggal_akhir || '').slice(0, 10) >= today).slice(0, 3);
    const highlights = upcoming.map(({ name, stage }) => ({
      title: name,
      body: `${formatStageRange(stage.tanggal_mulai, stage.tanggal_akhir)}. Lihat detail terbaru di portal resmi SSCASN BKN.`
    }));
    const updatedAtWib = new Intl.DateTimeFormat('id-ID', {
      dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Jakarta'
    }).format(new Date());

    return {
      sourceBadge: 'Sinkron langsung SSCASN BKN',
      updatedAtWib: `${updatedAtWib} WIB`,
      fetchedAt: Date.now(),
      timeline,
      highlights,
      citations: [{ uri: 'https://sscasn.bkn.go.id/', title: 'Portal Resmi SSCASN BKN — Timeline Pengadaan' }]
    };
  } catch (error) {
    if (!apiKey) throw error;
    console.error('Direct SSCASN timeline unavailable; using Google Search grounding:', error.message);
    return fetchGroundedTimeline(apiKey);
  }
}

async function handleGeminiRequest(body, apiKey) {
  const apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';
  const fullUrl = `${apiUrl}?key=${encodeURIComponent(apiKey)}`;

  return await fetch(fullUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });
}

async function fetchGroundedTimeline(apiKey) {
  const prompt = `Cari timeline terbaru Seleksi CASN Nasional 2026 dari portal resmi SSCASN BKN (https://sscasn.bkn.go.id/), bukan jadwal seleksi sekolah kedinasan atau PPPK.
Utamakan tanggal yang benar-benar tercantum di sumber resmi. Jangan mengarang tanggal. Kembalikan JSON valid saja dengan bentuk {"timeline":[{"date":"rentang tanggal","status":"status singkat","title":"nama tahap","desc":"deskripsi ringkas"}],"highlights":[{"title":"tahap terdekat","body":"tanggal dan keterangan"}]}.
Sertakan tahap pembuatan akun/pendaftaran dan liveness bila tersedia; jika tidak ada tanggal khusus liveness, katakan demikian. Masukkan pengumuman lowongan, pendaftaran, seleksi administrasi/sanggah, SKD, SKB CAT dan tahapan berikutnya yang tercantum.`;
  const response = await handleGeminiRequest({
    contents: [{ parts: [{ text: prompt }] }],
    tools: [{ google_search: {} }],
    generationConfig: { responseMimeType: 'application/json' }
  }, apiKey);
  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Gemini timeline fallback returned ${response.status}: ${errorBody}`);
  }

  const result = await response.json();
  const candidate = result?.candidates?.[0];
  const text = candidate?.content?.parts?.map(part => part.text || '').join('') || '';
  const parsed = JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, '').trim());
  if (!Array.isArray(parsed.timeline) || parsed.timeline.length === 0) {
    throw new Error('Grounded timeline response is empty');
  }

  const citations = (candidate.groundingMetadata?.groundingChunks || [])
    .map(item => item.web)
    .filter(web => web?.uri && web?.title)
    .map(web => ({ uri: web.uri, title: web.title }));
  const wibNow = new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Jakarta'
  }).format(new Date());

  return {
    sourceBadge: 'Google Search • SSCASN/BKN',
    updatedAtWib: `${wibNow} WIB`,
    fetchedAt: Date.now(),
    timeline: parsed.timeline,
    highlights: Array.isArray(parsed.highlights) ? parsed.highlights : parsed.timeline.slice(0, 3),
    citations: citations.length ? citations : [{ uri: 'https://sscasn.bkn.go.id/', title: 'Portal Resmi SSCASN BKN' }]
  };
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

    const pathname = new URL(request.url).pathname.replace(/\/+$/, '') || '/';
    if (pathname === '/timeline' && request.method === 'GET') {
      try {
        const timeline = await fetchOfficialTimeline(env.GEMINI_API_KEY);
        return new Response(JSON.stringify(timeline), {
          status: 200,
          headers: {
            ...corsHeaders,
            'Cache-Control': 'public, max-age=60',
            'Content-Type': 'application/json; charset=utf-8'
          }
        });
      } catch (error) {
        return new Response(
          JSON.stringify({ error: 'Official SSCASN timeline is temporarily unavailable' }),
          { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    }

    if (pathname !== '/') {
      return new Response('Not Found', { status: 404, headers: corsHeaders });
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
        console.error('Unable to sync official SSCASN timeline:', error instanceof Error ? error.message : 'Unknown error');
      return new Response(
        JSON.stringify({ error: 'Proxy error', details: error.message || 'Unknown error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
  }
};