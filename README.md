# 🏛️ SIMULASI CAT BKN — Platform Latihan & Simulasi SKD & SKB CPNS

![Version](https://img.shields.io/badge/Version-2.4.1-0F2C59?style=for-the-badge)
│   ├── env.example.js      # Template konfigurasi environment untuk penggunaan lokal
│   ├── sw.js               # Service worker PWA
│   └── workers/proxy.js    # Cloudflare Worker Gemini API proxy
![Format](https://img.shields.io/badge/Standar%20BKN-110%20Soal%20%7C%20100%20Menit-1D4ED8?style=for-the-badge)
![Platform](https://img.shields.io/badge/Platform-Mobile%20%26%20Desktop%20PWA-16A34A?style=for-the-badge)
![AI Powered](https://img.shields.io/badge/Gemini%20AI-Live%20News%20%26%20SKB%20Instansi-F59E0B?style=for-the-badge)

🔗 **Repository GitHub:** [https://github.com/mykhrll/simulasi-cat-bkn](https://github.com/mykhrll/simulasi-cat-bkn)  
🌐 **Live Web App (GitHub Pages):** [https://mykhrll.github.io/simulasi-cat-bkn/](https://mykhrll.github.io/simulasi-cat-bkn/)

Aplikasi web interaktif berbasis **Computer Assisted Test (CAT)** untuk latihan mandiri **Seleksi Kompetensi Dasar (SKD)**, **Seleksi Kompetensi Bidang (SKB) per Instansi**, serta **Simulasi Tes SKB Tambahan (Non-CAT)** CPNS yang terintegrasi dengan **Gemini AI** dan **Google Search Grounding**. Dirancang responsif agar berjalan mulus di **browser ponsel (Mobile Web)**, **laptop/desktop**, maupun dipasang sebagai aplikasi mandiri (**Progressive Web App / PWA**).

---

## 📁 Struktur File Repository

```text
simulasi-cat-bkn/
├── index.html          # UI utama (Tailwind CSS, Ruang CAT, Modal & PWA)
├── app.js              # Logika aplikasi (Timer, Bank Soal, Generator AI, Kalkulator)
├── env.js              # Konfigurasi environment API Key Gemini
├── env.example.js      # Template konfigurasi environment untuk penggunaan lokal
├── sw.js               # Service worker PWA
├── workers/
│   ├── proxy.js        # Cloudflare Worker Gemini API proxy
│   ├── wrangler.jsonc  # Konfigurasi deploy Wrangler
│   └── wrangler.toml   # Konfigurasi kompatibilitas Wrangler
├── .gitignore          # Daftar pengecualian file sistem operasi & editor
└── README.md           # Dokumentasi lengkap fitur & panduan deploy
```

---

## ✨ Fitur Utama Aplikasi

1. **Standar Resmi Ujian SKD BKN (110 Soal • 100 Menit • Skor Maksimal 550):**
   * TWK: 30 soal (+5 benar, 0 salah/kosong, PG: 65)
   * TIU: 35 soal (+5 benar, 0 salah/kosong, PG: 80)
   * TKP: 45 soal (gradasi 5-4-3-2-1, PG: 166)

2. **Live WIB Clock & Daily Reset (00:00 WIB):**
   * Jam WIB real-time dengan countdown ke reset harian
   * Auto-refresh paket SKD & SKB setiap pukul 00:00 WIB

3. **Generator Soal Tanpa Batas:**
   * Generate soal 1-500 secara instant (Hybrid AI & Parametrik)
   * Komposisi TWK/TIU/TKP proporsional atau sesuai permintaan

4. **Ruang CAT (2 Mode):**
   * Mode Simulasi Ujian: timer, navigasi nomor, flag ragu-ragu
   * Mode Belajar: hint, konfirmasi jawaban, batalkan pilihan

5. **Hasil & Riwayat:**
   * Evaluasi skor per subtes vs passing grade
   * Riwayat sesi tersimpan lokal (bisa hapus per sesi)

6. **Manajer Bank Soal:**
   * Tambah soal manual, ekspor JSON
   * Soal kustom TWK, TIU, TKP, SKB

---

## 📊 Tabel Ambang Batas Resmi SKD CPNS

| Subtes | Jumlah Soal | Nilai Benar | Nilai Salah | Passing Grade | Skor Maks |
|--------|-------------|-------------|-------------|---------------|-----------|
| **TWK** | 30 | +5 | 0 | **65** | 150 |
| **TIU** | 35 | +5 | 0 | **80** | 175 |
| **TKP** | 45 | 5-4-3-2-1 | 0 | **166** | 225 |

---

## 🔐 Keamanan API Key

Frontend GitHub Pages mengirim request AI ke Cloudflare Worker melalui `API_PROXY_URL`.
Simpan `GEMINI_API_KEY` sebagai Worker secret; jangan isi key ke `env.js`, frontend,
repository, atau `localStorage`. URL Worker bukan secret dan boleh berada di `env.js`.

Deploy Worker dari folder `workers` dengan `npx wrangler secret put GEMINI_API_KEY`
dan `npx wrangler deploy`. Pastikan `env.js` menunjuk ke URL Worker yang benar.
Rate limiting saat ini bersifat best-effort per instance Worker; gunakan Cloudflare
Rate Limiting rules untuk batas yang lebih konsisten.

Jika proxy tidak tersedia, generator soal lokal tetap berjalan. Key yang pernah
terpublikasi di riwayat Git harus dicabut dan diganti.

**Tanpa API Key:** aplikasi tetap berjalan dengan generator soal lokal.

---

## 🚀 Deploy di GitHub Pages

1. File utama berada di folder root pada branch `main`
2. Settings → Pages → Deploy from branch → `main` → `/ (root)`
3. Situs aktif di: https://mykhrll.github.io/simulasi-cat-bkn/
4. Tambahkan ke Layar Utama untuk instalasi mandiri

---

## 📝 Changelog

### v2.4.1 - Timeline SSCASN & Secure Proxy
* Sinkronisasi fallback timeline dengan jadwal resmi portal SSCASN BKN per 27 Desember 2026
* Gemini API melalui Cloudflare Worker dengan batas ukuran payload dan CORS exact-origin
* Fallback generator lokal tetap tersedia

### v2.4.0 - Final Release
* Arsitektur bersih: `index.html` + `app.js` terpisah
* Bank soal lengkap TWK, TIU, TKP gradasi, SKB per instansi
* Konfirmasi mode belajar & navigasi CAT yang stabil

### v2.3.0 - AI Integration
* Gemini AI untuk generate soal & berita live
* 8 instansi SKB CAT + tes tambahan non-CAT
* Analisis evaluasi & strategi belajar AI

### v2.2.0 - Info CPNS 2026
* Timeline & panduan SKB
* Kalkulator 40% SKD + 60% SKB

### v2.1.0 - Live WIB Clock
* Jam WIB real-time UTC+7
* Mode belajar anti-salah-pencet
* Riwayat hasil ujian

### v2.0.0 - PWA & Generator
* Logo vektor & ikon PNG 512x512
* Manifest PWA, service worker
* Generator soal 1-500