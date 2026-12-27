// ===========================================================================
// TEMPLATE KONFIGURASI ENVIRONMENT APLIKASI SIMULASI CAT BKN SKD & SKB CPNS
// Repository: https://github.com/mykhrll/simulasi-cat-bkn
// ===========================================================================
// File ini merupakan contoh konfigurasi. Untuk menggunakan AI Gemini,
// salin file ini menjadi env.js dan isi dengan API KEY Anda sendiri.
//
// OPSI 1: Gunakan API Key pribadi (REKOMENDASI)
//   - Daftarkan di https://aistudio.google.com/app/apikey
//   - Salin key API ke sini
//
// OPSI 2: Pakai proxy serverless (tanpa ekspos key publik)
//   - Buat endpoint di Cloudflare Workers / Vercel Serverless Function
//   - Proxy request ke Gemini API dengan rate-limiting
//   - Lihat dokumentasi di README.md
//
// OPSI 3: Tanpa AI (offline/hybrid mode)
//   - Generator soal akan otomatis fallback ke metodik lokal/paramétric
//   - Aplikasi tetap berjalan penuh tanpa API key
// ===========================================================================

window.ENV = {
  // GANTI DENGAN API KEY ANDA SENDIRI atau BIAR EMPTY untuk fallback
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