// ===========================================================================
// TEMPLATE KONFIGURASI ENVIRONMENT APLIKASI SIMULASI CAT BKN SKD & SKB CPNS
// Repository: https://github.com/mykhrll/simulasi-cat-bkn
// ===========================================================================
// File ini merupakan contoh konfigurasi. Untuk menggunakan AI Gemini,
// salin file ini menjadi env.js. File env.js dikirim ke browser; key di
// dalamnya dapat dilihat pengguna dan tidak aman untuk deployment publik.
//
// OPSI 1: Uji lokal dengan API Key pribadi (risiko ditanggung sendiri)
//   - Daftarkan di https://aistudio.google.com/app/apikey
//   - Jangan commit env.js atau gunakan key ini untuk situs publik
//
// OPSI 2: Pakai proxy serverless (tanpa ekspos key publik) - REKOMENDASI
//   - Deploy Cloudflare Worker di folder workers/proxy.js
//   - Set secret GEMINI_API_KEY di Cloudflare
//   - Isi API_PROXY_URL di env.js dengan URL worker
//   - API key Gemini tidak pernah tersimpan di frontend
//
// OPSI 3: Tanpa AI (offline/hybrid mode)
//   - Generator soal akan otomatis fallback ke metodik lokal/paramétric
//   - Aplikasi tetap berjalan penuh tanpa API key
// ===========================================================================

window.ENV = {
  // Biarkan kosong untuk fallback; key di file browser-visible bukan rahasia
  // GEMINI_API_KEY: "YOUR_GEMINI_API_KEY_HERE",
  
  // URL proxy API (opsional - untuk deployment dengan proxy serverless)
  // API_PROXY_URL: "https://your-proxy-worker.yourdomain.workers.dev",
  
  // Mode fallback otomatis bila API tidak tersedia
  ENABLE_FALLBACK: true,
  
  // Cache request API (deteksi rate limit & offline)
  REQUEST_TIMEOUT_MS: 15000
};

// Fungsi helper untuk mendapatkan API key yang aktif
window.getActiveGeminiApiKey = function() {
  return window.ENV.GEMINI_API_KEY || null;
};

// Fungsi untuk mengecek status koneksi API
window.isApiKeyConfigured = function() {
  return !!(window.ENV.GEMINI_API_KEY && window.ENV.GEMINI_API_KEY.length > 10);
};