// ============================================================================
// KONFIGURASI ENVIRONMENT APLIKASI SIMULASI CAT BKN SKD & SKB CPNS
// Repository: https://github.com/mykhrll/simulasi-cat-bkn
// ============================================================================
// File ini dimuat oleh index.html dan berjalan di browser, jadi key yang diisi
// di sini dapat dilihat oleh setiap pengguna. Jangan isi atau commit key untuk
// deployment publik.
// Untuk uji lokal pribadi, gunakan key hanya jika Anda menerima risiko tersebut.
//
// NOTE: API key bawaan tidak tersedia karena keamanan. Aplikasi akan
// fallback ke generator soal lokal bila tidak ada API key yang dikonfigurasi.
// ============================================================================

window.ENV = {
  // Biarkan kosong untuk fallback lokal, terutama pada deployment publik.
  // Format: "AIza..." (minimal 35 karakter)
  GEMINI_API_KEY: "",

  // URL proxy serverless (Cloudflare Workers) — direkomendasikan untuk publik.
  // API key Gemini tersimpan aman sebagai secret di backend worker, bukan di sini.
  API_PROXY_URL: "https://simulasi-cat-proxy.muhamad-khoirul-ramadhan.workers.dev",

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