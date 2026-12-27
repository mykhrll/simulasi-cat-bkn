# 🏛️ SIMULASI CAT BKN — Platform Latihan & Simulasi SKD & SKB CPNS

![Version](https://img.shields.io/badge/Version-2.4.3-0F2C59?style=for-the-badge)
![Format](https://img.shields.io/badge/Standar%20BKN-110%20Soal%20%7C%20100%20Menit-1D4ED8?style=for-the-badge)
![Platform](https://img.shields.io/badge/Platform-Mobile%20%26%20Desktop%20PWA-16A34A?style=for-the-badge)
![Timeline](https://img.shields.io/badge/Timeline-Vercel%20API%20%7C%20SSCASN%20BKN-0D9488?style=for-the-badge)

- 🔗 **Repository GitHub:** [https://github.com/mykhrll/simulasi-cat-bkn](https://github.com/mykhrll/simulasi-cat-bkn)
- 🌐 **Live Web App (GitHub Pages):** [https://mykhrll.github.io/simulasi-cat-bkn/](https://mykhrll.github.io/simulasi-cat-bkn/)
- ⏱️ **Timeline API (Vercel):** `https://simulasi-cat-bkn.vercel.app/api/timeline`

Aplikasi web interaktif berbasis **Computer Assisted Test (CAT)** untuk latihan mandiri **Seleksi Kompetensi Dasar (SKD)**, **Seleksi Kompetensi Bidang (SKB) per Instansi**, serta **Simulasi Tes SKB Tambahan (Non-CAT)** CPNS. Dirancang responsif agar berjalan mulus di **browser ponsel (Mobile Web)**, **laptop/desktop**, maupun dipasang sebagai aplikasi mandiri (**Progressive Web App / PWA**).

---

## 📁 Struktur File Repository

```text
simulasi-cat-bkn/
├── api/
│   └── timeline.js          # Vercel serverless function GET/OPTIONS /api/timeline (CORS exact-origin)
├── data/
│   └── sscasn-timeline.json # Snapshot fallback lokal timeline resmi SSCASN BKN
├── scripts/
│   └── sync-sscasn-timeline.mjs # Utilitas manual pembaruan snapshot fallback lokal
├── workers/
│   ├── proxy.js             # Cloudflare Worker proxy untuk fitur AI Gemini
│   ├── wrangler.jsonc       # Konfigurasi deploy Wrangler
│   └── wrangler.toml        # Konfigurasi kompatibilitas Wrangler
├── index.html               # UI utama (Tailwind CSS, Ruang CAT, Katalog SKB, Modal & PWA)
├── skb-data.js              # Profil 23 instansi aktif CPNS 2026 + Umum & 72 soal kurasi SKB
├── app.js                   # Logika aplikasi (Timer, Bank Soal, Generator AI, Sinkronisasi Timeline)
├── env.js                   # Konfigurasi URL proxy publik (tanpa API key)
├── env.example.js           # Template konfigurasi environment untuk penggunaan lokal
├── sw.js                    # Service worker PWA & cache offline snapshot fallback
├── .gitignore               # Daftar pengecualian file lokal & cache
└── README.md                # Dokumentasi lengkap fitur, arsitektur & panduan deploy
```

---

## ⏱️ Arsitektur Timeline Resmi SSCASN BKN

Frontend GitHub Pages tidak dapat memanggil API publik BKN secara langsung karena pembatasan CORS browser. Untuk menjaga pembaruan timeline tetap aman tanpa API key:

1. **Sumber Resmi:** `https://api-rekrutmen.bkn.go.id/portal/api/tahapan` (referensi portal: [https://sscasn.bkn.go.id/](https://sscasn.bkn.go.id/)).
2. **Backend Vercel (`GET /api/timeline`):**
   * Mengambil data publik BKN langsung dari server Vercel (`https://simulasi-cat-bkn.vercel.app/api/timeline`).
   * Menormalisasi record `Seleksi CASN Nasional 2026` dengan `jenis_pengadaan_nama: "CPNS"`, mengabaikan tahap tanpa nama, dan menggabungkan tanggal mayoritas antarinstansi.
   * Mengembalikan JSON terstruktur berisi `timeline`, `highlights`, `updatedAtWib`, `fetchedAt`, `institutionCount`, `source`, `sourceBadge`, serta tautan sumber resmi SSCASN.
   * Tidak memerlukan Gemini API key maupun secret apa pun.
   * Menerapkan **CORS exact-origin** khusus `https://mykhrll.github.io`, hanya mendukung method `GET` dan `OPTIONS`, serta menolak origin lain dengan HTTP `403`.
   * Menggunakan **cache edge singkat** (`Cache-Control: public, max-age=60, s-maxage=120, stale-while-revalidate=300`) dengan `Vary: Origin`.
3. **Jadwal Sinkronisasi Frontend (`app.js`):**
   * Saat aplikasi pertama kali dibuka.
   * Saat tab **Info, Timeline & SKB** dipilih.
   * Secara otomatis tiap **5 menit** selama halaman aktif (dan saat kembali visible).
   * Saat pengguna menekan tombol **Sinkronkan Timeline SSCASN**.
4. **Mekanisme Fallback & Indikator Sumber:**
   * Jika endpoint live berhasil, label sumber menampilkan badge hijau **Live Resmi SSCASN BKN**.
   * Jika endpoint live gagal (timeout, gangguan jaringan, atau blokir upstream), aplikasi otomatis mempertahankan cache data live terakhir (**Fallback Cache Live • SSCASN BKN**) atau beralih ke snapshot lokal `data/sscasn-timeline.json` (**Fallback Snapshot Lokal • SSCASN BKN**), lalu data bawaan di `app.js` bila diperlukan.
   * Snapshot fallback dapat diperbarui manual secara lokal dengan `node scripts/sync-sscasn-timeline.mjs`.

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
   * Generate soal 1-500 secara instan (Hybrid AI & Parametrik)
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

* Endpoint timeline **`GET /api/timeline` di Vercel tidak memerlukan API key** karena membaca API publik resmi SSCASN BKN.
* Fitur AI opsional (generator soal/analisis) dikirim melalui `API_PROXY_URL` ke Cloudflare Worker. Simpan `GEMINI_API_KEY` hanya sebagai secret Cloudflare Worker; **jangan** menaruh API key di `env.js`, frontend, repository Git, atau `localStorage`.
* Bila proxy AI tidak tersedia atau kuota terbatas, aplikasi tetap berjalan penuh menggunakan generator soal lokal.
* Deploy Worker (bila dibutuhkan) dari folder `workers/` dengan `npx wrangler secret put GEMINI_API_KEY` dan `npx wrangler deploy`.

---

## 🚀 Deploy

### Frontend (GitHub Pages)
1. Branch `main`, folder `/ (root)`.
2. Situs aktif di: https://mykhrll.github.io/simulasi-cat-bkn/
3. Tambahkan ke Layar Utama untuk instalasi sebagai PWA.

### API Timeline (Vercel)
1. Project Vercel `simulasi-cat-bkn` terhubung ke repository GitHub ini.
2. Push ke branch `main` otomatis membangun dan men-deploy endpoint serverless `https://simulasi-cat-bkn.vercel.app/api/timeline` dari `api/timeline.js`.
3. Tidak ada environment variable atau secret yang perlu ditambahkan untuk endpoint timeline.

---

## 📝 Changelog

### v2.4.3 - Katalog & Simulasi SKB 23 Instansi Aktif CPNS 2026 + Perbaikan Generator AI
* Menambahkan `skb-data.js` berisi profil lengkap **23 instansi aktif CPNS 2026** (bersumber dari API publik resmi BKN) ditambah opsi `Pemda & Umum`, lengkap dengan rumpun posisi, kisi-kisi SKB CAT, gambaran tes tambahan non-CAT, dan tautan pengumuman resmi masing-masing instansi
* Memperluas bank kurasi SKB dari 14 soal menjadi **72 soal spesifik** (3 soal kurasi per instansi, 5 opsi, petunjuk, dan pembahasan berbasis regulasi)
* Menambahkan dropdown instansi terkelompok dan **katalog instansi interaktif yang bisa dicari** dengan tombol cepat `Lihat Tes`, `Simulasi`, dan tautan pengumuman resmi
* Memprioritaskan soal sesuai instansi terpilih pada `buildSkbInstansiQuestionSet()` (kekurangan jumlah soal hanya diisi materi umum lintas-instansi, bukan soal kementerian lain yang tidak relevan)
* Memperbaiki `generateQuestionsWithGeminiAI()` di `app.js`: menghapus tool `google_search` yang memicu `429` quota grounding pada TWK/SKB, mempertajam prompt agar menyerupai karakter soal CAT BKN (TWK HOTS, TIU, TKP gradasi 5-4-3-2-1, SKB sesuai instansi), serta memvalidasi pola skor hasil AI secara ketat
* Memperbarui precache PWA `sw.js` (`cat-bkn-v2.4.3`) agar `skb-data.js` tersedia offline

### v2.4.2 - Vercel Live SSCASN Timeline API
* Menambahkan endpoint Vercel serverless `GET /api/timeline` (`api/timeline.js`) yang membaca langsung API resmi tahapan SSCASN BKN tanpa API key
* Menerapkan CORS exact-origin khusus `https://mykhrll.github.io`, dukungan `OPTIONS`/`GET` saja, dan cache edge singkat (`s-maxage=120`)
* Mengarahkan `app.js` ke endpoint live Vercel dengan fallback berlapis ke cache live terakhir dan snapshot lokal `data/sscasn-timeline.json`
* Membedakan label badge sumber live vs fallback pada UI dan menambahkan snapshot fallback ke precache service worker `sw.js`
* Sinkronisasi otomatis saat aplikasi dibuka, tab Info dipilih, halaman aktif tiap 5 menit, dan tombol manual
* Merapikan `README.md` (menghapus artefak badge/tree, mendokumentasikan arsitektur Vercel, fallback, dan struktur file terbaru)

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
