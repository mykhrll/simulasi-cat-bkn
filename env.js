// ============================================================================
// KONFIGURASI ENVIRONMENT APLIKASI SIMULASI CAT BKN SKD & SKB CPNS
// Repository: https://github.com/mykhrll/simulasi-cat-bkn
// ============================================================================
// File ini dimuat otomatis oleh index.html agar seluruh fitur Gemini AI
// (Generate Soal Otomatis, Update Berita Live, Analisis Evaluasi & Wawancara AI)
// aktif untuk seluruh pengguna.
//
// KAMI REKOMENDASI ANDA MENGITARU API KEY ANDA SENDIRI:
// 1. Daftar di https://aistudio.google.com/app/apikey
// 2. Salin key API ke window.ENV.GEMINI_API_KEY DI bawah
// 3. Atau gunakan proxy serverless untuk keamanan ekstra (lihat README.md)
//
// NOTE: API key bawaan tidak tersedia karena keamanan. Aplikasi akan
// fallback ke generator soal lokal bila tidak ada API key yang dikonfigurasi.
// ============================================================================

window.ENV = {
  // API Key Gemini Anda - BIARKAN EMPTY/KOSONG untuk fallback otomatis
  // Format: "AIza..." (minimal 35 karakter)
  GEMINI_API_KEY: "",
  
  // URL proxy API (opsional - untuk deployment dengan proxy serverless)
  // Aktifkan bila menggunakan proxy Cloudflare Workers / Vercel Function
  // API_PROXY_URL: "https://gemini-proxy.yourdomain.workers.dev",
  
  // Mode fallback otomatis bila API tidak tersedia
  ENABLE_FALLBACK: true,
  
  // Batas waktu request API (ms)
  REQUEST_TIMEOUT_MS: 15000,
  
  // Rate limiting cache untuk mencegah over-limit request
  MIN_REQUEST_INTERVAL_MS: 2000
};

// Fungsi helper untuk mendapatkan API key yang aktif
window.getActiveGeminiApiKey = function() {
  return window.ENV.GEMINI_API_KEY || null;
};

// Fungsi untuk mengecek status koneksi API
window.isApiKeyConfigured = function() {
  return !!(window.ENV.GEMINI_API_KEY && window.ENV.GEMINI_API_KEY.length > 35);
};