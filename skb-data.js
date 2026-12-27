// ============================================================================
// SIMULASI CAT BKN — PROFIL & BANK SOAL SKB 23 INSTANSI AKTIF CPNS 2026
// Sumber daftar instansi & tautan pengumuman: API Publik Resmi BKN
// https://api-rekrutmen.bkn.go.id/portal/api/tahapan (Seleksi CASN Nasional 2026)
// Catatan: Soal disusun menyerupai kisi-kisi & karakter resmi CAT BKN untuk
// latihan mandiri (bukan bocoran soal ujian asli).
// ============================================================================

window.SKB_INSTANSI_PROFILES = {
  // --- KEUANGAN & PENGAWASAN ---
  KEMENKEU: {
    name: 'Kementerian Keuangan (Kemenkeu)',
    shortName: 'Kemenkeu',
    group: 'Keuangan & Pengawasan',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://drive.google.com/file/d/1pqq78ZZaKxGykY60JTEuNGXG6ciCBImn/view?usp=sharing',
    positions: 'Analis Keuangan Negara, Pemeriksa Pajak, Pemeriksa Bea dan Cukai, Penilai, Pengelola APBN, Pranata Komputer.',
    kisiKisi: 'UU Keuangan Negara (UU 17/2003), APBN, Perbendaharaan Negara (UU 1/2004), Perpajakan (KUP/PPh/PPN), Kepabeanan & Cukai, serta Ekonomi Makro.',
    extraTests: 'Umumnya SKB CAT BKN + Psikotes + Wawancara/Kesehatan & Kebugaran. Cek bobot pasti pada pengumuman resmi Kemenkeu.',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA'],
    defaultWeight: '50',
    legacyGroup: 'KEMENKEU'
  },
  BPK: {
    name: 'Badan Pemeriksa Keuangan (BPK)',
    shortName: 'BPK',
    group: 'Keuangan & Pengawasan',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://rekrutmen-asn.bpk.go.id/',
    positions: 'Pemeriksa Ahli Pertama, Analis Hukum, Pranata Komputer, Pengelola Pengadaan, Auditor Keuangan Negara.',
    kisiKisi: 'UUD 1945 terkait BPK (Pasal 23E–23G), UU BPK (UU 15/2006), UU Pemeriksaan Pengelolaan & Tanggung Jawab Keuangan Negara (UU 15/2004), Standar Pemeriksaan Keuangan Negara (SPKN), dan Akuntansi Pemerintahan (SAP).',
    extraTests: 'Umumnya SKB CAT BKN + Psikotes + Wawancara/Kesehatan (serta tes khusus pada formasi pemeriksa bila diatur). Cek pengumuman resmi BPK.',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA'],
    defaultWeight: '50',
    legacyGroup: 'KEMENKEU'
  },
  BPKP: {
    name: 'Badan Pengawasan Keuangan dan Pembangunan (BPKP)',
    shortName: 'BPKP',
    group: 'Keuangan & Pengawasan',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://rekrutmen.bpkp.go.id',
    positions: 'Auditor Ahli Pertama, Auditor Terampil, Analis Kebijakan, Pranata Komputer, Perencana.',
    kisiKisi: 'Sistem Pengendalian Intern Pemerintah (PP 60/2008), Audit Intern Pemerintah (SAIPI), Manajemen Risiko, Anti-Fraud & Tata Kelola Keuangan Negara, serta Evaluasi Akuntabilitas Kinerja.',
    extraTests: 'Umumnya SKB CAT BKN + Psikotes + Wawancara/Praktik Kerja (mengikuti ketentuan pengumuman resmi BPKP).',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA'],
    defaultWeight: '60',
    legacyGroup: 'KEMENKEU'
  },

  // --- HUKUM, PERADILAN & KEAMANAN ---
  MA: {
    name: 'Mahkamah Agung RI (MA)',
    shortName: 'Mahkamah Agung',
    group: 'Hukum, Peradilan & Keamanan',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://www.mahkamahagung.go.id/media/15383',
    positions: 'Analis Perkara Peradilan, Klerek/Pengelola Perkara, Pranata Peradilan, Teknisi Sarana & Prasarana, Pranata Komputer.',
    kisiKisi: 'Kekuasaan Kehakiman (UU 48/2009), Hukum Acara Perdata & Pidana, Hukum Tata Usaha Negara, Hukum Agama/Peradilan, Hierarki Peraturan (UU 12/2011), serta Administrasi Perkara (e-Court).',
    extraTests: 'Umumnya SKB CAT BKN + Psikotes/Wawancara/Substansi Hukum sesuai jabatan yang dilamar (cek pengumuman resmi MA).',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA'],
    defaultWeight: '60',
    legacyGroup: 'MA_KEJAKSAAN'
  },
  KEJAKSAAN: {
    name: 'Kejaksaan Republik Indonesia',
    shortName: 'Kejaksaan RI',
    group: 'Hukum, Peradilan & Keamanan',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://rekrutmen.kejaksaan.go.id/',
    positions: 'Calon Jaksa, Pengelola Penanganan Perkara, Penjaga Tahanan, Petugas Barang Bukti, Pranata Komputer, Tenaga Kesehatan.',
    kisiKisi: 'UU Kejaksaan (UU 11/2021 jo. UU 16/2004), Hukum Pidana & Acara Pidana (KUHP/KUHAP), Asas Dominus Litis & Oportunitas, Tindak Pidana Korupsi, serta Perdata & Tata Usaha Negara.',
    extraTests: 'Umumnya SKB CAT BKN + Psikotes + Wawancara + Pemeriksaan Kesehatan/Kejiwaan + Kesamaptaan/Beladiri pada formasi tertentu.',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA', 'KESAMAPTAAN'],
    defaultWeight: '50',
    legacyGroup: 'MA_KEJAKSAAN'
  },
  KEMENKUM: {
    name: 'Kementerian Hukum (Kemenkum)',
    shortName: 'Kemenkum',
    group: 'Hukum, Peradilan & Keamanan',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://casn.kemenkum.go.id/download/1',
    positions: 'Perancang Peraturan Perundang-undangan, Analis Hukum, Pemeriksa Merek/Paten (KI), Penyuluh Hukum, Kurator Keperdataan.',
    kisiKisi: 'Pembentukan Peraturan Perundang-undangan (UU 12/2011 jo. UU 13/2022), Administrasi Hukum Umum (AHU), Kekayaan Intelektual (Merek, Paten, Hak Cipta), dan Pembinaan Hukum Nasional.',
    extraTests: 'Umumnya SKB CAT BKN + Wawancara / Praktik Kerja Teknis atau Psikotes sesuai jabatan (cek pengumuman resmi Kemenkum).',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA'],
    defaultWeight: '60',
    legacyGroup: 'KEMENKUM_IMIPAS'
  },
  KEMENIMIPAS: {
    name: 'Kementerian Imigrasi dan Pemasyarakatan (Kemenimipas)',
    shortName: 'Kemenimipas',
    group: 'Hukum, Peradilan & Keamanan',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://seleksicasn.kemenimipas.go.id/pengumuman/seleksi-pengadaan-calon-pegawai-negeri-sipil-kementerian-imigrasi-dan-pemasyarakatan-tahun-anggaran-2026',
    positions: 'Penjaga Tahanan, Pembimbing Kemasyarakatan, Pemeriksa Keimigrasian, Analis Keimigrasian, Tenaga Kesehatan Lapas.',
    kisiKisi: 'UU Keimigrasian (UU 6/2011), UU Pemasyarakatan (UU 22/2022), Dokumen Perjalanan & Izin Tinggal, Hak Warga Binaan, serta Reintegrasi Sosial & Keamanan Lapas/Rutan.',
    extraTests: 'Umumnya SKB CAT BKN + Kesamaptaan Fisik + Pemeriksaan Kesehatan/PFK + Wawancara & Keterampilan (cek bobot resmi Kemenimipas).',
    recommendedExtraTests: ['KESAMAPTAAN', 'WAWANCARA', 'PSIKOTES'],
    defaultWeight: '50',
    legacyGroup: 'KEMENKUM_IMIPAS'
  },
  KEMENHAM: {
    name: 'Kementerian Hak Asasi Manusia (Kemenham)',
    shortName: 'Kemenham',
    group: 'Hukum, Peradilan & Keamanan',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://s.kemenham.go.id/seleksi-cpns-2026',
    positions: 'Analis Hak Asasi Manusia, Penyuluh HAM, Analis Kebijakan, Peneliti/Perancang Instrumen HAM, Pranata Humas.',
    kisiKisi: 'UU Hak Asasi Manusia (UU 39/1999), UUD 1945 Pasal 28A–28J, Pengadilan HAM (UU 26/2000), Konvensi Internasional HAM (ICCPR/ICESCR/CEDAW), serta Pelayanan Komunikasi Masyarakat terkait HAM.',
    extraTests: 'Umumnya SKB CAT BKN + Psikotes / Wawancara Teknis HAM sesuai pengumuman resmi Kemenham.',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA'],
    defaultWeight: '60',
    legacyGroup: 'KEMENKUM_IMIPAS'
  },
  POLRI: {
    name: 'Kepolisian Negara RI (CPNS ASN Polri)',
    shortName: 'CPNS Polri',
    group: 'Hukum, Peradilan & Keamanan',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://drive.google.com/drive/folders/1yAzAmppXB4_e5RJSfW8aWE8ih-iSUCFO?usp=sharing',
    positions: 'Tenaga Kesehatan Polri (Dokter/Perawat/Apoteker), Pranata Komputer, Analis Hukum, Pengelola Keuangan, Teknisi & Administrasi.',
    kisiKisi: 'UU Kepolisian (UU 2/2002), Tribrata & Catur Prasetya, Tugas Pokok Polri (Kamtibmas, Penegakan Hukum, Perlindungan/Pengayoman), Pelayanan Publik Presisi, dan Kompetensi Teknis Jabatan.',
    extraTests: 'Umumnya SKB CAT BKN + Psikotes + Pemeriksaan Kesehatan + Wawancara/Penelusuran Mental Kepribadian (PMK) sesuai pengumuman Polri.',
    recommendedExtraTests: ['PSIKOTES', 'KESAMAPTAAN', 'WAWANCARA'],
    defaultWeight: '50',
    legacyGroup: 'MA_KEJAKSAAN'
  },
  BIN: {
    name: 'Badan Intelijen Negara (BIN)',
    shortName: 'BIN',
    group: 'Hukum, Peradilan & Keamanan',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://www.bin.go.id/',
    positions: 'Agen Intelijen, Analis Intelijen, Pengolah Data Intelijen, Pranata Komputer, Tenaga Pendukung Teknis & Medis.',
    kisiKisi: 'UU Intelijen Negara (UU 17/2011), Siklus Intelijen, Keamanan Nasional & Deteksi Dini, Kerahasiaan Negara, Analisis Isu Strategis, dan Wawasan Geopolitik.',
    extraTests: 'Seleksi ketat: SKB CAT BKN + Psikologi + Kesehatan Jiwa/Fisik + Kesamaptaan + Wawancara/Mental Ideologi (ikuti pengumuman resmi BIN).',
    recommendedExtraTests: ['PSIKOTES', 'KESAMAPTAAN', 'WAWANCARA'],
    defaultWeight: '50',
    legacyGroup: 'MA_KEJAKSAAN'
  },

  // --- SIBER, DATA & TEKNOLOGI ---
  BSSN: {
    name: 'Badan Siber dan Sandi Negara (BSSN)',
    shortName: 'BSSN',
    group: 'Siber, Data & Teknologi',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://www.bssn.go.id/cpns-bssn-2026/',
    positions: 'Manggala Informatika, Sandiman, Pranata Komputer, Analis Keamanan Siber, Perekayasa Kriptografi.',
    kisiKisi: 'Keamanan Informasi (CIA Triad, ISO 27001), Kriptografi Simetris/Asimetris & Sertifikat Elektronik, UU PDP (UU 27/2022), Arsitektur SPBE (Perpres 95/2018), Keamanan Jaringan & Incident Response (CSIRT).',
    extraTests: 'Umumnya SKB CAT BKN + Psikotes + Wawancara/Praktik Kerja Teknis Siber & Kriptografi + Kesehatan/Kebugaran (cek pengumuman resmi BSSN).',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA'],
    defaultWeight: '50',
    legacyGroup: 'KOMDIGI_BSSN'
  },
  BPS: {
    name: 'Badan Pusat Statistik (BPS)',
    shortName: 'BPS',
    group: 'Siber, Data & Teknologi',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://casn.bps.go.id/',
    positions: 'Statistisi Ahli Pertama, Pranata Komputer, Analis Data, Auditor, Pengelola Keuangan.',
    kisiKisi: 'UU Statistik (UU 16/1997), Satu Data Indonesia (Perpres 39/2019), Statistika Deskriptif & Inferensial, Teknik Sampling & Survei, Indikator Makroekonomi (Inflasi, PDB, Gini Ratio, IPM), serta Basis Data.',
    extraTests: 'Umumnya SKB CAT BKN (bobot dominan atau 100% sesuai ketentuan pengumuman BPS) dan wawancara/psikotes bila disyaratkan formasi.',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA'],
    defaultWeight: '100',
    legacyGroup: 'KOMDIGI_BSSN'
  },

  // --- PENDIDIKAN, KESEHATAN & GIZI ---
  KEMENDIKDASMEN: {
    name: 'Kementerian Pendidikan Dasar dan Menengah',
    shortName: 'Kemendikdasmen',
    group: 'Pendidikan, Kesehatan & Gizi',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://casn.kemendikdasmen.go.id/',
    positions: 'Guru/Pendidik, Pengembang Teknologi Pembelajaran, Analis Kebijakan Pendidikan, Widyaiswara, Pranata Laboratorium, Arsiparis.',
    kisiKisi: 'Kompetensi Pedagogik, Teori Belajar, Asesmen Formatif & Sumatif, Kurikulum Nasional, Literasi–Numerasi, Pendidikan Karakter, dan Sistem Pendidikan Nasional (UU 20/2003).',
    extraTests: 'Umumnya SKB CAT BKN + Praktik Kerja/Microteaching & Wawancara (cek ketentuan resmi Kemendikdasmen).',
    recommendedExtraTests: ['WAWANCARA', 'PSIKOTES'],
    defaultWeight: '60',
    legacyGroup: 'KEMENDIKDASMEN'
  },
  KEMDIKTISAINTEK: {
    name: 'Kementerian Pendidikan Tinggi, Sains, dan Teknologi',
    shortName: 'Kemdiktisaintek',
    group: 'Pendidikan, Kesehatan & Gizi',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://osdm.kemdiktisaintek.go.id/pengadaan',
    positions: 'Dosen Asisten Ahli/Lektor, Pranata Laboratorium Pendidikan (PLP), Analis Kebijakan Riset, Pranata Komputer.',
    kisiKisi: 'Tri Dharma Perguruan Tinggi, UU Pendidikan Tinggi (UU 12/2012), Etika Akademik & Publikasi Ilmiah, Metodologi Penelitian, Rancangan Pembelajaran Semester (RPS), serta Sistem Penjaminan Mutu Dikti.',
    extraTests: 'Umumnya SKB CAT BKN + Praktik Mengajar (Microteaching) + Wawancara Substansi Akademik (cek pengumuman resmi Kemdiktisaintek).',
    recommendedExtraTests: ['WAWANCARA', 'PSIKOTES'],
    defaultWeight: '60',
    legacyGroup: 'KEMENDIKDASMEN'
  },
  KEMENKES: {
    name: 'Kementerian Kesehatan (Kemenkes)',
    shortName: 'Kemenkes',
    group: 'Pendidikan, Kesehatan & Gizi',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://casn.kemkes.go.id',
    positions: 'Dokter/Dokter Gigi, Perawat, Bidan, Apoteker, Epidemiolog Kesehatan, Pranata Lab Kesehatan, Administrator Kesehatan.',
    kisiKisi: 'UU Kesehatan (UU 17/2023), Sistem Kesehatan Nasional, Transformasi Kesehatan (6 Pilar), Epidemiologi & Pencegahan Penyakit, Keselamatan Pasien, BPJS/JKN, dan Etika Profesi Kesehatan.',
    extraTests: 'Umumnya SKB CAT BKN + Wawancara/Psikotes/Uji Praktik Klinis pada jabatan tertentu (cek pengumuman resmi Kemenkes).',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA'],
    defaultWeight: '60',
    legacyGroup: 'KEMENKES'
  },
  BGN: {
    name: 'Badan Gizi Nasional (BGN)',
    shortName: 'BGN',
    group: 'Pendidikan, Kesehatan & Gizi',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://www.bgn.go.id/news/pengumuman/pengumuman-seleksi-cpns-badan-gizi-nasional-tahun-anggaran-2026',
    positions: 'Nutrisionis, Analis Ketahanan Pangan & Gizi, Pengawas Keamanan Pangan, Akuntan/Pengelola Keuangan, Pranata Komputer.',
    kisiKisi: 'Tata Kelola Badan Gizi Nasional (Perpres 83/2024), Program Makan Bergizi Gratis (MBG), Gizi Seimbang (AKG), Keamanan & Higiene Sanitasi Pangan (HACCP), serta Pencegahan Stunting & Malnutrisi.',
    extraTests: 'Umumnya SKB CAT BKN + Psikotes / Wawancara sesuai formasi (cek rincian bobot pada pengumuman resmi BGN).',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA'],
    defaultWeight: '60',
    legacyGroup: 'KEMENKES'
  },
  BKKBN: {
    name: 'Kemendukbangga / BKKBN',
    shortName: 'BKKBN',
    group: 'Pendidikan, Kesehatan & Gizi',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://drive.google.com/drive/folders/1h8uxuCdjRXsDqtqodFoHwDGUXQcRk3ui',
    positions: 'Penyuluh KB, Penata Kependudukan & KB, Analis Kebijakan, Penggerak Swadaya Masyarakat, Pranata Komputer.',
    kisiKisi: 'UU Perkembangan Kependudukan & Pembangunan Keluarga (UU 52/2009), Program Bangga Kencana, Percepatan Penurunan Stunting (Perpres 72/2021), Demografi & Bonus Demografi, serta Konseling Keluarga.',
    extraTests: 'Umumnya SKB CAT BKN + Psikotes / Wawancara bila diatur dalam pengumuman resmi Kemendukbangga/BKKBN.',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA'],
    defaultWeight: '60',
    legacyGroup: 'PEMDA_UMUM'
  },

  // --- PANGAN, SDA & EKONOMI ---
  KEMENTAN: {
    name: 'Kementerian Pertanian (Kementan)',
    shortName: 'Kementan',
    group: 'Pangan, SDA & Ekonomi',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://casn.pertanian.go.id/2026/pengumuman/pengumuman-seleksi-pengadaan-calon-pegawai-negeri-sipil-kementerian-pertanian-republik-indonesia-tahun-anggaran-2026',
    positions: 'Penyuluh Pertanian, Analis Pasar Hasil Pertanian, Medik Veteriner, Pengawas Mutu Hasil Pertanian, Pengendali OPT.',
    kisiKisi: 'UU Sistem Budi Daya Pertanian Berkelanjutan (UU 22/2019), Ketahanan Pangan Nasional, Pengendalian Hama Terpadu (PHT), Kesehatan Hewan & Zoonosis, serta Modernisasi & Mekanisasi Pertanian.',
    extraTests: 'Umumnya SKB CAT BKN + Psikotes / Wawancara Teknis (cek pengumuman resmi Kementan).',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA'],
    defaultWeight: '60',
    legacyGroup: 'KEHUTANAN_SAR'
  },
  KEHUTANAN: {
    name: 'Kementerian Kehutanan',
    shortName: 'Kehutanan',
    group: 'Pangan, SDA & Ekonomi',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://casn.kehutanan.go.id',
    positions: 'Polisi Kehutanan (Polhut), Manggala Agni (Pengendali Kebakaran Hutan), Pengendali Ekosistem Hutan (PEH), Penyuluh Kehutanan.',
    kisiKisi: 'UU Kehutanan (UU 41/1999), Konservasi SDA Hayati & Ekosistem, Kawasan Suaka Alam & Pelestarian Alam, Pencegahan & Pengendalian Karhutla, serta Perhutanan Sosial.',
    extraTests: 'Umumnya SKB CAT BKN + Kesamaptaan Jasmani + Kesehatan/PFK & Wawancara pada jabatan lapangan seperti Polhut/Manggala Agni.',
    recommendedExtraTests: ['KESAMAPTAAN', 'PSIKOTES', 'WAWANCARA'],
    defaultWeight: '50',
    legacyGroup: 'KEHUTANAN_SAR'
  },
  KKP: {
    name: 'Kementerian Kelautan dan Perikanan (KKP)',
    shortName: 'KKP',
    group: 'Pangan, SDA & Ekonomi',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://sdmao.kkp.go.id/',
    positions: 'Pengawas Perikanan, Pengendali Hama & Penyakit Ikan, Penyuluh Perikanan, Analis Akuakultur, Pengelola Ekosistem Laut.',
    kisiKisi: 'UU Perikanan (UU 31/2004 jo. UU 45/2009), Ekonomi Biru (Blue Economy), Pemberantasan IUU Fishing, Pengelolaan Wilayah Pesisir & Pulau-Pulau Kecil, serta Budidaya Perikanan Berkelanjutan.',
    extraTests: 'Umumnya SKB CAT BKN + Kesamaptaan / Praktik Kerja / Wawancara pada jabatan pengawasan laut tertentu (cek pengumuman resmi KKP).',
    recommendedExtraTests: ['KESAMAPTAAN', 'WAWANCARA'],
    defaultWeight: '60',
    legacyGroup: 'KEHUTANAN_SAR'
  },
  KOP: {
    name: 'Kementerian Koperasi',
    shortName: 'Kemenkop',
    group: 'Pangan, SDA & Ekonomi',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://kop.go.id/pengumuman-cpns2026',
    positions: 'Pengawas Koperasi, Penyuluh Koperasi, Analis Kebijakan, Pengelola Keuangan, Pranata Komputer.',
    kisiKisi: 'UU Perkoperasian (UU 25/1992), Asas & Prinsip Koperasi, Perangkat Organisasi Koperasi (RAT, Pengurus, Pengawas), Akuntansi & SHU Koperasi, serta Digitalisasi & Penguatan Kelembagaan Koperasi.',
    extraTests: 'Umumnya SKB CAT BKN + Wawancara / Psikotes bila disyaratkan pada pengumuman resmi Kementerian Koperasi.',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA'],
    defaultWeight: '60',
    legacyGroup: 'PEMDA_UMUM'
  },

  // --- DIPLOMASI & AGAMA ---
  KEMLU: {
    name: 'Kementerian Luar Negeri (Kemlu)',
    shortName: 'Kemlu',
    group: 'Diplomasi & Agama',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://e-casn.kemlu.go.id/',
    positions: 'Diplomat Ahli Pertama, Penata Kanselerai, Pranata Informasi Diplomatik, Analis Hukum Internasional.',
    kisiKisi: 'UU Hubungan Luar Negeri (UU 37/1999), Politik Luar Negeri Bebas Aktif, Konvensi Wina 1961/1963, Hukum Internasional & Perjanjian Internasional, ASEAN & PBB, serta Perlindungan WNI di Luar Negeri.',
    extraTests: 'Umumnya SKB CAT + Tes Bahasa Asing + Substansi Diplomasi/Esai + Wawancara & Psikotes (cek bobot resmi e-CASN Kemlu).',
    recommendedExtraTests: ['WAWANCARA', 'PSIKOTES'],
    defaultWeight: '50',
    legacyGroup: 'MA_KEJAKSAAN'
  },
  KEMENAG: {
    name: 'Kementerian Agama (Kemenag)',
    shortName: 'Kemenag',
    group: 'Diplomasi & Agama',
    openingStatus: 'CPNS 2026',
    officialUrl: 'https://kemenag.go.id/informasi/pengumuman-pengadaan-calon-pegawai-negeri-sipil-kementerian-agama-republik-indonesia-tahun-anggaran-2026',
    positions: 'Penyuluh Agama, Penghulu, Guru Madrasah/Agama, Dosen PTKN, Auditor, Pranata Komputer, Analis Kebijakan.',
    kisiKisi: 'Moderasi Beragama (4 Indikator Utama), Wawasan Kebangsaan & Toleransi Umat Beragama, Pedagogik/Dakwah & Bimbingan Masyarakat, Tata Kelola Haji/Umrah & Zakat/Wakaf, serta Regulasi Kemenag.',
    extraTests: 'Umumnya SKB CAT BKN + Praktik Kerja & Wawancara Moderasi Beragama/Kompetensi Teknis (cek pengumuman resmi Kemenag).',
    recommendedExtraTests: ['WAWANCARA', 'PSIKOTES'],
    defaultWeight: '50',
    legacyGroup: 'KEMENDIKDASMEN'
  },

  // --- UMUM & PEMERINTAH DAERAH ---
  PEMDA_UMUM: {
    name: 'Pemerintah Daerah & Instansi Umum (Latihan Lintas Instansi)',
    shortName: 'Pemda & Umum',
    group: 'Umum & Pemerintah Daerah',
    openingStatus: 'Latihan Umum',
    officialUrl: 'https://sscasn.bkn.go.id/',
    positions: 'Analis Kebijakan, Arsiparis, Pranata Komputer, Auditor, Tenaga Administrasi & Pelayanan Publik Pemda.',
    kisiKisi: 'Manajemen ASN (UU 20/2023) & Core Values BerAKHLAK, Pelayanan Publik (UU 25/2009), Pemerintahan Daerah (UU 23/2014), serta Kearsipan (UU 43/2009).',
    extraTests: 'Mayoritas Pemerintah Daerah menggunakan 100% SKB CAT BKN tanpa tes tambahan non-CAT.',
    recommendedExtraTests: ['PSIKOTES', 'WAWANCARA'],
    defaultWeight: '100',
    legacyGroup: 'PEMDA_UMUM'
  }
};

window.SKB_INSTANSI_QUESTIONS = [
  // --- KEMENKEU ---
  {
    id: 'skb-kemenkeu-1', subtest: 'SKB', instansi: 'KEMENKEU', topic: 'Keuangan Negara (UU No. 17 Tahun 2003)',
    question: 'Dalam pengelolaan keuangan negara berdasarkan UU Nomor 17 Tahun 2003, prinsip yang mewajibkan seluruh penerimaan dan pengeluaran negara dicatat secara utuh tanpa kompensasi langsung disebut asas ....',
    hint: 'Asas pencatatan bruto secara utuh dalam dokumen anggaran.',
    explanation: 'Asas Universalitas mewajibkan setiap transaksi keuangan negara ditampilkan secara utuh (bruto) dalam dokumen anggaran tanpa saling mengompensasi.',
    options: [
      { text: 'Asas Universalitas', score: 5 },
      { text: 'Asas Tahunan', score: 0 },
      { text: 'Asas Spesialitas', score: 0 },
      { text: 'Asas Desentralisasi', score: 0 },
      { text: 'Asas Kontinuitas', score: 0 }
    ]
  },
  {
    id: 'skb-kemenkeu-2', subtest: 'SKB', instansi: 'KEMENKEU', topic: 'Perbendaharaan Negara (UU No. 1 Tahun 2004)',
    question: 'Pejabat pada satuan kerja yang diberi kewenangan mengambil keputusan dan/atau melakukan tindakan yang dapat mengakibatkan pengeluaran atas beban anggaran belanja negara disebut ....',
    hint: 'Penandatangan kontrak pengadaan dan penerbit SPP pada satker.',
    explanation: 'Berdasarkan UU No. 1 Tahun 2004, Pejabat Pembuat Komitmen (PPK) bertugas mengambil keputusan/tindakan yang mengakibatkan pengeluaran anggaran belanja negara.',
    options: [
      { text: 'Pejabat Pembuat Komitmen (PPK)', score: 5 },
      { text: 'Bendahara Penerimaan', score: 0 },
      { text: 'Pejabat Penandatangan Surat Perintah Membayar (PPSPM)', score: 0 },
      { text: 'Kuasa Bendahara Umum Negara', score: 0 },
      { text: 'Auditor Internal Inspektorat', score: 0 }
    ]
  },
  {
    id: 'skb-kemenkeu-3', subtest: 'SKB', instansi: 'KEMENKEU', topic: 'Perpajakan — Asas Pemungutan',
    question: 'Dalam sistem perpajakan Indonesia (self-assessment system), wewenang penuh menghitung, memperhitungkan, menyetor, dan melaporkan sendiri jumlah pajak yang terutang berada pada ....',
    hint: 'Berbeda dengan official assessment yang dihitung fiskus.',
    explanation: 'Pada sistem self-assessment, Wajib Pajak dipercaya untuk menghitung, membayar, dan melaporkan sendiri kewajiban perpajakannya sesuai ketentuan undang-undang.',
    options: [
      { text: 'Wajib Pajak sendiri', score: 5 },
      { text: 'Otoritas Jasa Keuangan (OJK)', score: 0 },
      { text: 'Badan Pemeriksa Keuangan (BPK)', score: 0 },
      { text: 'Bendahara Umum Daerah', score: 0 },
      { text: 'Notaris / Pejabat Pembuat Akta', score: 0 }
    ]
  },

  // --- BPK ---
  {
    id: 'skb-bpk-1', subtest: 'SKB', instansi: 'BPK', topic: 'Kelembagaan BPK (UUD 1945)',
    question: 'Berdasarkan Pasal 23E ayat (2) UUD NRI Tahun 1945, hasil pemeriksaan keuangan negara yang dilakukan oleh BPK diserahkan kepada ....',
    hint: 'Lembaga perwakilan rakyat sesuai tingkat kewenangannya.',
    explanation: 'Pasal 23E ayat (2) UUD 1945 menyatakan hasil pemeriksaan keuangan negara diserahkan kepada DPR, DPD, dan DPRD sesuai dengan kewenangannya.',
    options: [
      { text: 'DPR, DPD, dan DPRD sesuai dengan kewenangannya', score: 5 },
      { text: 'Presiden dan Menteri Keuangan saja', score: 0 },
      { text: 'Mahkamah Agung dan Komisi Yudisial', score: 0 },
      { text: 'BPKP dan Inspektorat Jenderal Kementerian', score: 0 },
      { text: 'Ombudsman RI dan KPK', score: 0 }
    ]
  },
  {
    id: 'skb-bpk-2', subtest: 'SKB', instansi: 'BPK', topic: 'Jenis Pemeriksaan BPK (UU 15/2004)',
    question: 'Pemeriksaan yang dilakukan BPK atas aspek ekonomi, efisiensi, serta efektivitas dalam pengelolaan keuangan negara disebut pemeriksaan ....',
    hint: 'Menilai 3E: ekonomis, efisien, dan efektif.',
    explanation: 'UU No. 15 Tahun 2004 membagi pemeriksaan menjadi pemeriksaan keuangan, pemeriksaan kinerja (menilai aspek ekonomi, efisiensi, dan efektivitas), dan pemeriksaan dengan tujuan tertentu (PDTT).',
    options: [
      { text: 'Pemeriksaan Kinerja', score: 5 },
      { text: 'Pemeriksaan Keuangan', score: 0 },
      { text: 'Pemeriksaan Kepatuhan Internal', score: 0 },
      { text: 'Reviu Anggaran Semesteran', score: 0 },
      { text: 'Audit Pengawasan Melekat', score: 0 }
    ]
  },
  {
    id: 'skb-bpk-3', subtest: 'SKB', instansi: 'BPK', topic: 'Opini Audit Laporan Keuangan',
    question: 'Apabila auditor BPK menyatakan bahwa laporan keuangan telah disajikan secara wajar dalam semua hal yang material sesuai standar akuntansi pemerintahan tanpa pengecualian yang signifikan, opini yang diberikan adalah ....',
    hint: 'Opini tertinggi dalam pemeriksaan keuangan.',
    explanation: 'Opini Wajar Tanpa Pengecualian (WTP / Unqualified Opinion) diberikan ketika laporan keuangan menyajikan secara wajar sesuai SAP dalam semua hal material.',
    options: [
      { text: 'Wajar Tanpa Pengecualian (WTP)', score: 5 },
      { text: 'Wajar Dengan Pengecualian (WDP)', score: 0 },
      { text: 'Tidak Wajar (TW)', score: 0 },
      { text: 'Tidak Memberikan Pendapat (TMP)', score: 0 },
      { text: 'Catatan Atas Laporan Keuangan (CaLK)', score: 0 }
    ]
  },

  // --- BPKP ---
  {
    id: 'skb-bpkp-1', subtest: 'SKB', instansi: 'BPKP', topic: 'SPIP (PP No. 60 Tahun 2008)',
    question: 'Berdasarkan PP Nomor 60 Tahun 2008 tentang Sistem Pengendalian Intern Pemerintah (SPIP), berikut ini yang merupakan unsur SPIP sekaligus fondasi seluruh unsur pengendalian lainnya adalah ....',
    hint: 'Mencakup integritas, nilai etika, dan kepemimpinan kondusif.',
    explanation: 'Lingkungan Pengendalian merupakan unsur pertama sekaligus fondasi SPIP (unsur lainnya: Penilaian Risiko, Kegiatan Pengendalian, Informasi & Komunikasi, serta Pemantauan).',
    options: [
      { text: 'Lingkungan Pengendalian', score: 5 },
      { text: 'Pelaporan Fiskal Tahunan', score: 0 },
      { text: 'Restrukturisasi Organisasi', score: 0 },
      { text: 'Rekrutmen Terbuka Jabatan', score: 0 },
      { text: 'Pengadaan Barang/Jasa Langsung', score: 0 }
    ]
  },
  {
    id: 'skb-bpkp-2', subtest: 'SKB', instansi: 'BPKP', topic: 'Peran APIP & BPKP',
    question: 'Dalam kerangka Three Lines Model pada pengawasan intern pemerintah, peran utama Aparat Pengawasan Intern Pemerintah (APIP) termasuk BPKP berada pada lini ....',
    hint: 'Memberikan asurans dan konsultansi independen.',
    explanation: 'Lini ketiga (Third Line) ditempati audit intern/APIP yang memberikan keyakinan (assurance) dan konsultansi independen kepada pimpinan atas tata kelola, risiko, dan pengendalian.',
    options: [
      { text: 'Lini ketiga (asurans dan konsultansi independen)', score: 5 },
      { text: 'Lini pertama (pemilik proses operasional harian)', score: 0 },
      { text: 'Lini kedua (unit kepatuhan internal semata)', score: 0 },
      { text: 'Lini legislatif (pembentuk undang-undang)', score: 0 },
      { text: 'Lini yudikatif (pemutus sengketa hukum)', score: 0 }
    ]
  },
  {
    id: 'skb-bpkp-3', subtest: 'SKB', instansi: 'BPKP', topic: 'Anti-Fraud (Fraud Triangle)',
    question: 'Teori klasik Fraud Triangle yang sering digunakan auditor investigatif untuk menganalisis penyebab terjadinya kecurangan terdiri atas tiga elemen utama, yaitu ....',
    hint: 'Ada dorongan, celah, dan pembenaran diri.',
    explanation: 'Fraud Triangle terdiri atas Pressure (tekanan), Opportunity (peluang/kesempatan), dan Rationalization (rasionalisasi/pembenaran).',
    options: [
      { text: 'Tekanan (Pressure), Kesempatan (Opportunity), dan Rasionalisasi (Rationalization)', score: 5 },
      { text: 'Kewenangan, Anggaran, dan Kolaborasi', score: 0 },
      { text: 'Efisiensi, Efektivitas, dan Ekonomis', score: 0 },
      { text: 'Transparansi, Akuntabilitas, dan Partisipasi', score: 0 },
      { text: 'Perencanaan, Pelaksanaan, dan Pengarsipan', score: 0 }
    ]
  },

  // --- MA ---
  {
    id: 'skb-ma-1', subtest: 'SKB', instansi: 'MA', topic: 'Kekuasaan Kehakiman (UU 48/2009)',
    question: 'Berdasarkan UUD 1945 dan UU Nomor 48 Tahun 2009, empat lingkungan peradilan yang berada di bawah Mahkamah Agung RI adalah ....',
    hint: 'Umum, Agama, Militer, dan Tata Usaha Negara.',
    explanation: 'Empat lingkungan peradilan di bawah Mahkamah Agung adalah Peradilan Umum, Peradilan Agama, Peradilan Militer, dan Peradilan Tata Usaha Negara (TUN).',
    options: [
      { text: 'Peradilan Umum, Agama, Militer, dan Tata Usaha Negara', score: 5 },
      { text: 'Peradilan Umum, Konstitusi, Militer, dan Tipikor', score: 0 },
      { text: 'Peradilan Pajak, Niaga, Konstitusi, dan Agama', score: 0 },
      { text: 'Peradilan Umum, Adat, Syariah, dan Arbitrase', score: 0 },
      { text: 'Peradilan Pidana, Perdata, Yudisial, dan Konstitusi', score: 0 }
    ]
  },
  {
    id: 'skb-ma-2', subtest: 'SKB', instansi: 'MA', topic: 'Hierarki Peraturan (UU No. 12/2011)',
    question: 'Berdasarkan Pasal 7 ayat (1) UU Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan, jenis peraturan yang berada tepat di bawah Undang-Undang/Perppu adalah ....',
    hint: 'UUD 1945 → Tap MPR → UU/Perppu → PP → Perpres → Perda.',
    explanation: 'Sesuai Pasal 7 ayat (1) UU No. 12 Tahun 2011, peraturan tepat di bawah UU/Perppu adalah Peraturan Pemerintah (PP).',
    options: [
      { text: 'Peraturan Pemerintah (PP)', score: 5 },
      { text: 'Peraturan Presiden (Perpres)', score: 0 },
      { text: 'Peraturan Menteri (Permen)', score: 0 },
      { text: 'Peraturan Daerah Provinsi', score: 0 },
      { text: 'Ketetapan MPR (Tap MPR)', score: 0 }
    ]
  },
  {
    id: 'skb-ma-3', subtest: 'SKB', instansi: 'MA', topic: 'Asas Peradilan Cepat, Sederhana & Biaya Ringan',
    question: 'Upaya hukum luar biasa terhadap putusan pengadilan yang telah memperoleh kekuatan hukum tetap (inkracht) yang diajukan ke Mahkamah Agung apabila ditemukan bukti baru (novum) disebut ....',
    hint: 'Disingkat PK.',
    explanation: 'Peninjauan Kembali (PK) merupakan upaya hukum luar biasa atas putusan berkekuatan hukum tetap, antara lain bila ditemukan keadaan baru (novum) yang bersifat menentukan.',
    options: [
      { text: 'Peninjauan Kembali (PK)', score: 5 },
      { text: 'Banding ke Pengadilan Tinggi', score: 0 },
      { text: 'Eksepsi Kompetensi Absolut', score: 0 },
      { text: 'Praperadilan', score: 0 },
      { text: 'Mediasi Perkara', score: 0 }
    ]
  },

  // --- KEJAKSAAN ---
  {
    id: 'skb-kejaksaan-1', subtest: 'SKB', instansi: 'KEJAKSAAN', topic: 'Asas Hukum Acara Pidana',
    question: 'Asas hukum acara pidana yang menyatakan bahwa setiap orang yang disangka, ditangkap, ditahan, atau dituntut wajib dianggap tidak bersalah sampai adanya putusan pengadilan yang berkekuatan hukum tetap disebut ....',
    hint: 'Presumption of innocence.',
    explanation: 'Asas Praduga Tak Bersalah (Presumption of Innocence) menjamin hak tersangka/terdakwa hingga putusan inkracht dijatuhkan.',
    options: [
      { text: 'Asas Praduga Tak Bersalah (Presumption of Innocence)', score: 5 },
      { text: 'Asas Ne Bis In Idem', score: 0 },
      { text: 'Asas Legalitas (Nullum Delictum)', score: 0 },
      { text: 'Asas Oportunitas', score: 0 },
      { text: 'Asas In Dubio Pro Reo', score: 0 }
    ]
  },
  {
    id: 'skb-kejaksaan-2', subtest: 'SKB', instansi: 'KEJAKSAAN', topic: 'Kewenangan Khusus Jaksa Agung',
    question: 'Wewenang khusus Jaksa Agung untuk mengesampingkan perkara pidana demi kepentingan umum dalam sistem hukum Indonesia merupakan perwujudan dari asas ....',
    hint: 'Seponering demi kepentingan umum.',
    explanation: 'Asas Oportunitas memberikan kewenangan kepada Jaksa Agung untuk tidak menuntut suatu perkara pidana ke pengadilan (seponering) demi kepentingan umum.',
    options: [
      { text: 'Asas Oportunitas', score: 5 },
      { text: 'Asas Retroaktif', score: 0 },
      { text: 'Asas Fiksi Hukum', score: 0 },
      { text: 'Asas Gleichheit', score: 0 },
      { text: 'Asas Pacta Sunt Servanda', score: 0 }
    ]
  },
  {
    id: 'skb-kejaksaan-3', subtest: 'SKB', instansi: 'KEJAKSAAN', topic: 'UU Kejaksaan (UU 11/2021)',
    question: 'Dalam bidang perdata dan tata usaha negara (Datun), Jaksa dengan kuasa khusus dapat bertindak baik di dalam maupun di luar pengadilan untuk dan atas nama ....',
    hint: 'Mewakili negara atau pemerintah.',
    explanation: 'Jaksa Pengacara Negara (JPN) berwenang mewakili negara atau pemerintah dalam perkara perdata dan tata usaha negara berdasarkan surat kuasa khusus.',
    options: [
      { text: 'Negara atau pemerintah', score: 5 },
      { text: 'Partai politik peserta pemilu', score: 0 },
      { text: 'Perusahaan swasta asing secara bebas', score: 0 },
      { text: 'Organisasi masyarakat internasional', score: 0 },
      { text: 'Perseorangan dalam sengketa waris murni', score: 0 }
    ]
  },

  // --- KEMENKUM ---
  {
    id: 'skb-kemenkum-1', subtest: 'SKB', instansi: 'KEMENKUM', topic: 'Asas Peraturan Perundang-undangan',
    question: 'Dalam ilmu perundang-undangan, asas yang menyatakan bahwa peraturan yang lebih khusus mengesampingkan peraturan yang lebih umum disebut ....',
    hint: 'Lex specialis ...',
    explanation: 'Asas Lex Specialis Derogat Legi Generali menyatakan aturan hukum yang khusus mengesampingkan aturan hukum yang umum pada derajat yang sama.',
    options: [
      { text: 'Lex specialis derogat legi generali', score: 5 },
      { text: 'Lex superior derogat legi inferiori', score: 0 },
      { text: 'Lex posteriori derogat legi priori', score: 0 },
      { text: 'Ne bis in idem', score: 0 },
      { text: 'Nullum delictum nulla poena sine praevia lege', score: 0 }
    ]
  },
  {
    id: 'skb-kemenkum-2', subtest: 'SKB', instansi: 'KEMENKUM', topic: 'Kekayaan Intelektual — Merek & Paten',
    question: 'Hak eksklusif yang diberikan negara kepada inventor atas hasil invensinya di bidang teknologi untuk selama waktu tertentu melaksanakan sendiri invensi tersebut atau memberi persetujuan pihak lain disebut ....',
    hint: 'Berbeda dengan hak cipta (karya seni/sastra) dan merek (tanda dagang).',
    explanation: 'Paten diberikan atas invensi di bidang teknologi, sedangkan Hak Cipta melindungi karya seni/sastra/ilmu pengetahuan dan Merek melindungi tanda pembeda barang/jasa.',
    options: [
      { text: 'Paten', score: 5 },
      { text: 'Hak Cipta', score: 0 },
      { text: 'Merek Kolektif', score: 0 },
      { text: 'Indikasi Geografis', score: 0 },
      { text: 'Rahasia Dagang', score: 0 }
    ]
  },
  {
    id: 'skb-kemenkum-3', subtest: 'SKB', instansi: 'KEMENKUM', topic: 'Pembentukan Regulasi (UU 13/2022)',
    question: 'Metode pembentukan peraturan perundang-undangan yang menggabungkan atau mengubah beberapa substansi undang-undang ke dalam satu undang-undang sekaligus disebut metode ....',
    hint: 'Diadopsi secara tegas melalui UU Nomor 13 Tahun 2022.',
    explanation: 'UU No. 13 Tahun 2022 mengatur penggunaan metode omnibus dalam penyusunan peraturan perundang-undangan.',
    options: [
      { text: 'Metode Omnibus', score: 5 },
      { text: 'Metode Dekonsentrasi', score: 0 },
      { text: 'Metode Arbitrase', score: 0 },
      { text: 'Metode Yurisprudensi', score: 0 },
      { text: 'Metode Ratifikasi Sepihak', score: 0 }
    ]
  },

  // --- KEMENIMIPAS ---
  {
    id: 'skb-kemenimipas-1', subtest: 'SKB', instansi: 'KEMENIMIPAS', topic: 'Keimigrasian (UU No. 6 Tahun 2011)',
    question: 'Dokumen perjalanan resmi yang dikeluarkan oleh pemerintah suatu negara kepada warga negaranya untuk melakukan perjalanan antarnegara disebut ....',
    hint: 'Berbeda dengan visa yang diterbitkan negara tujuan.',
    explanation: 'Paspor adalah dokumen resmi identitas perjalanan internasional yang dikeluarkan negara asal bagi warga negaranya.',
    options: [
      { text: 'Paspor', score: 5 },
      { text: 'Visa Kunjungan', score: 0 },
      { text: 'Izin Tinggal Terbatas (ITAS)', score: 0 },
      { text: 'Kartu Izin Tinggal Tetap (KITAP)', score: 0 },
      { text: 'SKCK', score: 0 }
    ]
  },
  {
    id: 'skb-kemenimipas-2', subtest: 'SKB', instansi: 'KEMENIMIPAS', topic: 'Pemasyarakatan (UU No. 22 Tahun 2022)',
    question: 'Berdasarkan UU Nomor 22 Tahun 2022 tentang Pemasyarakatan, sistem pemasyarakatan diselenggarakan untuk membentuk Warga Binaan agar menyadari kesalahan, memperbaiki diri, dan tidak mengulangi tindak pidana melalui proses ....',
    hint: 'Kembali diterima wajar di lingkungan masyarakat.',
    explanation: 'UU No. 22 Tahun 2022 menegaskan tujuan utama pemasyarakatan adalah reintegrasi sosial agar Warga Binaan dapat kembali hidup wajar di masyarakat.',
    options: [
      { text: 'Reintegrasi sosial', score: 5 },
      { text: 'Retribusi pidana mutlak', score: 0 },
      { text: 'Isolasi permanen', score: 0 },
      { text: 'Ekstradisi lintas wilayah', score: 0 },
      { text: 'Arbitrase administratif', score: 0 }
    ]
  },
  {
    id: 'skb-kemenimipas-3', subtest: 'SKB', instansi: 'KEMENIMIPAS', topic: 'Tindakan Administratif Keimigrasian',
    question: 'Tindakan administratif keimigrasian berupa mengeluarkan orang asing dari wilayah Indonesia karena melanggar ketentuan keimigrasian disebut ....',
    hint: 'Berbeda dengan ekstradisi yang berkaitan dengan tindak pidana antarnegara.',
    explanation: 'Deportasi adalah tindakan paksa mengeluarkan orang asing dari Wilayah Indonesia berdasarkan UU No. 6 Tahun 2011 tentang Keimigrasian.',
    options: [
      { text: 'Deportasi', score: 5 },
      { text: 'Naturalisasi', score: 0 },
      { text: 'Remisi', score: 0 },
      { text: 'Asimilasi', score: 0 },
      { text: 'Grasi', score: 0 }
    ]
  },

  // --- KEMENHAM ---
  {
    id: 'skb-kemenham-1', subtest: 'SKB', instansi: 'KEMENHAM', topic: 'Hak Non-Derogable (UUD 1945)',
    question: 'Berdasarkan Pasal 28I ayat (1) UUD NRI Tahun 1945, hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun (non-derogable rights) meliputi berikut ini, KECUALI ....',
    hint: 'Pilih hak yang boleh dibatasi undang-undang demi ketertiban umum.',
    explanation: 'Hak hidup, hak tidak disiksa, hak kemerdekaan pikiran dan hati nurani, hak beragama, hak tidak diperbudak, hak diakui sebagai pribadi di hadapan hukum, dan hak tidak dituntut hukum berlaku surut adalah non-derogable rights. Hak menyelenggarakan unjuk rasa dapat diatur/dibatasi UU.',
    options: [
      { text: 'Hak menyelenggarakan unjuk rasa di ruang publik tanpa izin aturan', score: 5 },
      { text: 'Hak untuk hidup', score: 0 },
      { text: 'Hak untuk tidak disiksa', score: 0 },
      { text: 'Hak untuk tidak diperbudak', score: 0 },
      { text: 'Hak untuk tidak dituntut atas dasar hukum yang berlaku surut', score: 0 }
    ]
  },
  {
    id: 'skb-kemenham-2', subtest: 'SKB', instansi: 'KEMENHAM', topic: 'Kewajiban Negara dalam HAM',
    question: 'Dalam instrumen hukum HAM internasional, tiga kewajiban utama negara (state obligations) terhadap pemenuhan HAM masyarakat adalah ....',
    hint: 'Menghormati, melindungi, dan memenuhi.',
    explanation: 'Prinsip universal HAM menetapkan tiga kewajiban negara: to respect (menghormati), to protect (melindungi), dan to fulfill (memenuhi).',
    options: [
      { text: 'Respect, Protect, dan Fulfill (Menghormati, Melindungi, Memenuhi)', score: 5 },
      { text: 'Monitor, Control, dan Restrict', score: 0 },
      { text: 'Audit, Prosecute, dan Isolate', score: 0 },
      { text: 'Regulate, Tax, dan Distribute', score: 0 },
      { text: 'Suspend, Delay, dan Replace', score: 0 }
    ]
  },
  {
    id: 'skb-kemenham-3', subtest: 'SKB', instansi: 'KEMENHAM', topic: 'Pelanggaran HAM Berat (UU 26/2000)',
    question: 'Menurut UU Nomor 26 Tahun 2000 tentang Pengadilan HAM, dua jenis tindak pidana yang termasuk kategori pelanggaran HAM berat adalah ....',
    hint: 'Genosida dan kejahatan terhadap kemanusiaan.',
    explanation: 'Pasal 7 UU No. 26 Tahun 2000 menyebutkan pelanggaran HAM berat meliputi kejahatan genosida dan kejahatan terhadap kemanusiaan.',
    options: [
      { text: 'Kejahatan genosida dan kejahatan terhadap kemanusiaan', score: 5 },
      { text: 'Korupsi dan pencucian uang lintas negara', score: 0 },
      { text: 'Pencemaran nama baik dan pelanggaran lalu lintas', score: 0 },
      { text: 'Wanprestasi kontrak dagang dan sengketa merek', score: 0 },
      { text: 'Penyelundupan barang dan pelanggaran bea cukai', score: 0 }
    ]
  },

  // --- POLRI ---
  {
    id: 'skb-polri-1', subtest: 'SKB', instansi: 'POLRI', topic: 'Tugas Pokok Polri (UU No. 2 Tahun 2002)',
    question: 'Berdasarkan Pasal 13 UU Nomor 2 Tahun 2002 tentang Kepolisian Negara RI, tiga tugas pokok Polri adalah ....',
    hint: 'Kamtibmas, penegakan hukum, serta perlindungan/pengayoman/pelayanan.',
    explanation: 'Pasal 13 UU No. 2/2002 menetapkan tugas pokok Polri: memelihara keamanan & ketertiban masyarakat, menegakkan hukum, dan memberikan perlindungan, pengayoman, serta pelayanan kepada masyarakat.',
    options: [
      { text: 'Memelihara kamtibmas, menegakkan hukum, dan memberi perlindungan, pengayoman, serta pelayanan kepada masyarakat', score: 5 },
      { text: 'Menyusun APBN, mengadili perkara perdata, dan menarik pajak daerah', score: 0 },
      { text: 'Menetapkan tarif ekspor, menjaga perbatasan militer, dan mengeluarkan paspor', score: 0 },
      { text: 'Memutus uji materi UU, merancang perda, dan mengaudit BUMN', score: 0 },
      { text: 'Menjalankan penuntutan di sidang pengadilan dan memberikan remisi narapidana', score: 0 }
    ]
  },
  {
    id: 'skb-polri-2', subtest: 'SKB', instansi: 'POLRI', topic: 'Pedoman Hidup & Etika Polri',
    question: 'Pedoman hidup Polri yang berbunyi "Berbakti kepada nusa dan bangsa dengan penuh ketakwaan terhadap Tuhan Yang Maha Esa" merupakan bagian dari nilai dasar ....',
    hint: 'Tiga butir pedoman hidup Kepolisian RI.',
    explanation: 'Tribrata adalah pedoman hidup anggota Polri yang terdiri atas tiga butir janji pengabdian kepada bangsa, hukum, dan masyarakat.',
    options: [
      { text: 'Tribrata', score: 5 },
      { text: 'Sapta Marga', score: 0 },
      { text: 'Panca Prasetya KORPRI', score: 0 },
      { text: 'Tri Dharma Perguruan Tinggi', score: 0 },
      { text: 'Dasa Darma', score: 0 }
    ]
  },
  {
    id: 'skb-polri-3', subtest: 'SKB', instansi: 'POLRI', topic: 'Diskresi & Kepatuhan Hukum ASN Polri',
    question: 'Sebagai Pegawai Negeri pada Polri (ASN Polri), ketika menghadapi permintaan informasi penyidikan yang masih bersifat rahasia dari pihak luar tanpa dasar hukum, sikap yang paling tepat adalah ....',
    hint: 'Menjaga kerahasiaan jabatan dan profesionalisme.',
    explanation: 'ASN Polri wajib menjaga kerahasiaan informasi jabatan/penyidikan sesuai ketentuan perundang-undangan dan mengarahkan permohonan resmi melalui jalur PPID/prosedur yang sah.',
    options: [
      { text: 'Menolak secara sopan dan mengarahkan ke prosedur permohonan informasi resmi sesuai ketentuan hukum', score: 5 },
      { text: 'Membagikan ringkasan dokumen lewat pesan pribadi agar cepat selesai', score: 0 },
      { text: 'Mengunggah sebagian berkas di media sosial sebagai bentuk transparansi', score: 0 },
      { text: 'Meminta imbalan kecil sebelum memberikan salinan berkas', score: 0 },
      { text: 'Memberikan akses penuh kepada rekan dekat tanpa izin atasan', score: 0 }
    ]
  },

  // --- BIN ---
  {
    id: 'skb-bin-1', subtest: 'SKB', instansi: 'BIN', topic: 'Prinsip Intelijen Negara (UU 17/2011)',
    question: 'Berdasarkan UU Nomor 17 Tahun 2011 tentang Intelijen Negara, salah satu fungsi utama Intelijen Negara adalah memberikan peringatan dini terhadap potensi ancaman terhadap keamanan nasional, yang disebut fungsi ....',
    hint: 'Penyelidikan, Pengamanan, dan Penggalangan.',
    explanation: 'UU No. 17 Tahun 2011 menetapkan tiga fungsi Intelijen Negara: Penyelidikan (deteksi dini), Pengamanan, dan Penggalangan.',
    options: [
      { text: 'Penyelidikan (deteksi dini dan peringatan dini)', score: 5 },
      { text: 'Penuntutan pidana umum di pengadilan', score: 0 },
      { text: 'Audit kepatuhan anggaran kementerian', score: 0 },
      { text: 'Pengawasan peredaran obat dan makanan', score: 0 },
      { text: 'Pemberian izin tinggal orang asing', score: 0 }
    ]
  },
  {
    id: 'skb-bin-2', subtest: 'SKB', instansi: 'BIN', topic: 'Siklus Intelijen (Intelligence Cycle)',
    question: 'Urutan tahapan dasar dalam siklus intelijen (intelligence cycle) yang tepat sebelum produk intelijen disampaikan kepada pengambil keputusan (user) adalah ....',
    hint: 'Mulai dari perencanaan/arahan → pengumpulan → pengolahan/analisis → diseminasi.',
    explanation: 'Siklus intelijen standar meliputi: Perencanaan & Pengarahan (Planning/Direction), Pengumpulan (Collection), Pengolahan & Analisis (Processing/Analysis), dan Diseminasi (Dissemination).',
    options: [
      { text: 'Perencanaan → Pengumpulan → Pengolahan/Analisis → Diseminasi', score: 5 },
      { text: 'Diseminasi → Pengumpulan → Perencanaan → Analisis', score: 0 },
      { text: 'Pengumpulan → Diseminasi → Pengarsipan → Perencanaan', score: 0 },
      { text: 'Analisis → Diseminasi → Pengumpulan → Evaluasi Publik', score: 0 },
      { text: 'Publikasi Terbuka → Pengumpulan → Pengarahan → Verifikasi', score: 0 }
    ]
  },
  {
    id: 'skb-bin-3', subtest: 'SKB', instansi: 'BIN', topic: 'Asas Kerahasiaan Intelijen',
    question: 'Dalam prinsip pengelolaan informasi rahasia intelijen, pembatasan akses informasi hanya kepada personel yang memang memerlukan informasi tersebut untuk pelaksanaan tugasnya dikenal dengan prinsip ....',
    hint: 'Need-to-know basis.',
    explanation: 'Prinsip Need to Know membatasi distribusi informasi rahasia hanya kepada pejabat/personel yang berwenang dan membutuhkannya secara langsung dalam tugas.',
    options: [
      { text: 'Need to Know (atas dasar kebutuhan tugas)', score: 5 },
      { text: 'Open Access (akses terbuka untuk umum)', score: 0 },
      { text: 'Crowd Sourcing (pengumpulan massa terbuka)', score: 0 },
      { text: 'Public Disclosure (keterbukaan penuh)', score: 0 },
      { text: 'Peer Broadcast (penyebaran antar seluruh unit)', score: 0 }
    ]
  },

  // --- BSSN ---
  {
    id: 'skb-bssn-1', subtest: 'SKB', instansi: 'BSSN', topic: 'Keamanan Informasi & Kriptografi',
    question: 'Dalam penerapan Sistem Pemerintahan Berbasis Elektronik (SPBE), mekanisme kriptografi yang menggunakan kunci publik untuk mengenkripsi data dan kunci privat untuk mendekripsi data disebut ....',
    hint: 'Menggunakan pasangan dua kunci berbeda (mis. RSA/ECC).',
    explanation: 'Kriptografi asimetris (public-key cryptography) memakai pasangan kunci publik dan kunci privat untuk kerahasiaan maupun tanda tangan digital.',
    options: [
      { text: 'Kriptografi Asimetris', score: 5 },
      { text: 'Kriptografi Simetris', score: 0 },
      { text: 'Hashing Satu Arah', score: 0 },
      { text: 'Steganografi Citra', score: 0 },
      { text: 'Tokenisasi Sesi', score: 0 }
    ]
  },
  {
    id: 'skb-bssn-2', subtest: 'SKB', instansi: 'BSSN', topic: 'CIA Triad & Basis Data',
    question: 'Pada perancangan basis data relasional, normalisasi hingga bentuk normal ketiga (3NF) bertujuan utama menghilangkan ketergantungan transitif untuk mencegah terjadinya ....',
    hint: 'Duplikasi data dan anomali operasi tabel.',
    explanation: 'Normalisasi 3NF meminimalkan redundansi data serta mencegah anomali insert, update, dan delete.',
    options: [
      { text: 'Redundansi data serta anomali insert, update, dan delete', score: 5 },
      { text: 'Keterlambatan koneksi jaringan antar server lokal', score: 0 },
      { text: 'Penggunaan primary key pada tabel induk', score: 0 },
      { text: 'Kebutuhan pencadangan otomatis harian pusat data', score: 0 },
      { text: 'Enkripsi kolom kata sandi pengguna aplikasi', score: 0 }
    ]
  },
  {
    id: 'skb-bssn-3', subtest: 'SKB', instansi: 'BSSN', topic: 'UU Pelindungan Data Pribadi (UU 27/2022)',
    question: 'Berdasarkan UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (PDP), apabila terjadi kegagalan pelindungan data pribadi (data breach), Pengendali Data Pribadi wajib menyampaikan pemberitahuan tertulis paling lambat dalam waktu ....',
    hint: '3 hari kerja / 3 × 24 jam.',
    explanation: 'Pasal 46 UU No. 27 Tahun 2022 mewajibkan Pengendali Data Pribadi menyampaikan pemberitahuan tertulis paling lambat 3 × 24 jam sejak diketahui terjadi kegagalan pelindungan data pribadi.',
    options: [
      { text: '3 × 24 jam', score: 5 },
      { text: '14 × 24 jam', score: 0 },
      { text: '30 hari kalender', score: 0 },
      { text: '7 hari kerja', score: 0 },
      { text: '1 tahun anggaran', score: 0 }
    ]
  },

  // --- BPS ---
  {
    id: 'skb-bps-1', subtest: 'SKB', instansi: 'BPS', topic: 'UU Statistik (UU No. 16 Tahun 1997)',
    question: 'Berdasarkan UU Nomor 16 Tahun 1997 tentang Statistik, jenis statistik yang penyelenggaraannya dilakukan secara eksklusif oleh BPS dan meliputi sensus penduduk, pertanian, serta ekonomi disebut ....',
    hint: 'Dibagi menjadi statistik dasar, sektoral, dan khusus.',
    explanation: 'Statistik Dasar diselenggarakan oleh BPS untuk keperluan yang bersifat luas bagi pemerintah dan masyarakat (termasuk sensus dan survei nasional utama).',
    options: [
      { text: 'Statistik Dasar', score: 5 },
      { text: 'Statistik Sektoral', score: 0 },
      { text: 'Statistik Khusus', score: 0 },
      { text: 'Statistik Komersial', score: 0 },
      { text: 'Statistik Internal Instansi', score: 0 }
    ]
  },
  {
    id: 'skb-bps-2', subtest: 'SKB', instansi: 'BPS', topic: 'Indikator Kemiskinan & Ketimpangan',
    question: 'Ukuran ketimpangan distribusi pendapatan masyarakat yang nilainya berkisar antara 0 (pemerataan sempurna) hingga 1 (ketimpangan sempurna) yang dirilis berkala oleh BPS disebut ....',
    hint: 'Dihitung dari Kurva Lorenz.',
    explanation: 'Rasio Gini (Gini Ratio) mengukur tingkat ketimpangan pengeluaran/pendapatan dengan rentang 0 hingga 1.',
    options: [
      { text: 'Rasio Gini (Gini Ratio)', score: 5 },
      { text: 'Indeks Harga Konsumen (IHK)', score: 0 },
      { text: 'Nilai Tukar Petani (NTP)', score: 0 },
      { text: 'Tingkat Pengangguran Terbuka (TPT)', score: 0 },
      { text: 'Angka Harapan Hidup (AHH)', score: 0 }
    ]
  },
  {
    id: 'skb-bps-3', subtest: 'SKB', instansi: 'BPS', topic: 'Statistika Deskriptif — Ukuran Pemusatan',
    question: 'Jika suatu kumpulan data pendapatan rumah tangga mengandung beberapa nilai ekstrem sangat tinggi (outlier), ukuran pemusatan data yang paling tahan (robust) dan representatif untuk digunakan adalah ....',
    hint: 'Nilai tengah setelah data diurutkan.',
    explanation: 'Median tidak terpengaruh secara drastis oleh nilai ekstrem (outlier), berbeda dengan rata-rata hitung (mean) yang dapat tertarik jauh ke arah pencilan.',
    options: [
      { text: 'Median', score: 5 },
      { text: 'Mean (rata-rata hitung)', score: 0 },
      { text: 'Jangkauan (range)', score: 0 },
      { text: 'Varians populasi', score: 0 },
      { text: 'Nilai maksimum', score: 0 }
    ]
  },

  // --- KEMENDIKDASMEN ---
  {
    id: 'skb-kemendikdasmen-1', subtest: 'SKB', instansi: 'KEMENDIKDASMEN', topic: 'Pedagogik & Evaluasi Pembelajaran',
    question: 'Asesmen yang dilakukan oleh pendidik selama proses pembelajaran berlangsung untuk memantau perkembangan belajar peserta didik dan memberikan umpan balik perbaikan secara langsung disebut ....',
    hint: 'Assessment for learning / selama proses belajar.',
    explanation: 'Asesmen formatif dilaksanakan selama proses belajar untuk memperbaiki strategi mengajar dan membantu peserta didik mencapai tujuan pembelajaran.',
    options: [
      { text: 'Asesmen Formatif', score: 5 },
      { text: 'Asesmen Sumatif', score: 0 },
      { text: 'Asesmen Penempatan', score: 0 },
      { text: 'Asesmen Sertifikasi', score: 0 },
      { text: 'Asesmen Akreditasi', score: 0 }
    ]
  },
  {
    id: 'skb-kemendikdasmen-2', subtest: 'SKB', instansi: 'KEMENDIKDASMEN', topic: 'Teori Belajar Konstruktivisme',
    question: 'Konsep jarak antara kemampuan aktual peserta didik saat belajar sendiri dengan potensi yang dapat dicapai melalui bimbingan guru atau teman sebaya menurut Vygotsky disebut ....',
    hint: 'Zone of Proximal ...',
    explanation: 'Lev Vygotsky memperkenalkan Zone of Proximal Development (ZPD) dan dukungan belajar bertahap (scaffolding) untuk membantu peserta didik mencapai kemandirian.',
    options: [
      { text: 'Zone of Proximal Development (ZPD)', score: 5 },
      { text: 'Classical Conditioning', score: 0 },
      { text: 'Operant Punishment', score: 0 },
      { text: 'Tabula Rasa', score: 0 },
      { text: 'Trial and Error Mekanis', score: 0 }
    ]
  },
  {
    id: 'skb-kemendikdasmen-3', subtest: 'SKB', instansi: 'KEMENDIKDASMEN', topic: 'Taksonomi Bloom Revisi (HOTS)',
    question: 'Dalam Taksonomi Bloom revisi Anderson & Krathwohl, tingkatan kognitif yang termasuk kemampuan berpikir tingkat tinggi (HOTS) adalah ....',
    hint: 'C4, C5, dan C6.',
    explanation: 'Tingkatan HOTS mencakup Menganalisis (C4), Mengevaluasi (C5), dan Mencipta (C6). Mengingat (C1), Memahami (C2), dan Menerapkan (C3) berada pada ranah LOTS/MOTS.',
    options: [
      { text: 'Menganalisis (C4), Mengevaluasi (C5), dan Mencipta (C6)', score: 5 },
      { text: 'Mengingat (C1), Memahami (C2), dan Menyebutkan', score: 0 },
      { text: 'Menghafal (C1) dan Menerapkan rumus rutin (C3)', score: 0 },
      { text: 'Mengulang definisi dan menyalin catatan buku', score: 0 },
      { text: 'Meniru contoh tanpa analisis konteks', score: 0 }
    ]
  },

  // --- KEMDIKTISAINTEK ---
  {
    id: 'skb-kemdiktisaintek-1', subtest: 'SKB', instansi: 'KEMDIKTISAINTEK', topic: 'Tri Dharma Perguruan Tinggi (UU 12/2012)',
    question: 'Berdasarkan UU Nomor 12 Tahun 2012 tentang Pendidikan Tinggi, kewajiban perguruan tinggi untuk menyelenggarakan pendidikan, penelitian, dan pengabdian kepada masyarakat disebut ....',
    hint: 'Tiga pilar utama perguruan tinggi Indonesia.',
    explanation: 'Tri Dharma Perguruan Tinggi terdiri atas pendidikan dan pengajaran, penelitian, serta pengabdian kepada masyarakat.',
    options: [
      { text: 'Tri Dharma Perguruan Tinggi', score: 5 },
      { text: 'Otonomi Fiskal Kampus', score: 0 },
      { text: 'Sistem Kredit Semester (SKS)', score: 0 },
      { text: 'Merdeka Administrasi Dosen', score: 0 },
      { text: 'Standar Akreditasi Internasional', score: 0 }
    ]
  },
  {
    id: 'skb-kemdiktisaintek-2', subtest: 'SKB', instansi: 'KEMDIKTISAINTEK', topic: 'Integritas & Etika Publikasi Ilmiah',
    question: 'Tindakan mengklaim data, gagasan, atau karya tulis ilmiah milik orang lain sebagai karya sendiri tanpa mencantumkan sumber/sitasi yang semestinya dalam publikasi ilmiah disebut ....',
    hint: 'Pelanggaran integritas akademik paling umum.',
    explanation: 'Plagiarisme adalah perbuatan mengambil gagasan/tulisan orang lain tanpa pengakuan/sitasi yang sah. Fabrikasi adalah mengarang data, sedangkan falsifikasi adalah memanipulasi data.',
    options: [
      { text: 'Plagiarisme', score: 5 },
      { text: 'Peer Review', score: 0 },
      { text: 'Parafrasa Terkutip', score: 0 },
      { text: 'Open Science', score: 0 },
      { text: 'Meta-Analisis', score: 0 }
    ]
  },
  {
    id: 'skb-kemdiktisaintek-3', subtest: 'SKB', instansi: 'KEMDIKTISAINTEK', topic: 'Perencanaan Pembelajaran (RPS)',
    question: 'Dalam penyusunan Rencana Pembelajaran Semester (RPS) berbasis Outcome-Based Education (OBE), keselarasan antara Capaian Pembelajaran Lulusan (CPL), CPMK, metode belajar, dan asesmen disebut ....',
    hint: 'Constructive ...',
    explanation: 'Constructive Alignment memastikan tujuan pembelajaran, pengalaman/metode belajar, dan instrumen asesmen saling selaras satu sama lain.',
    options: [
      { text: 'Constructive Alignment (Keselarasan Konstruktif)', score: 5 },
      { text: 'Random Sampling', score: 0 },
      { text: 'Passive Lecturing', score: 0 },
      { text: 'Linear Grading', score: 0 },
      { text: 'Institutional Audit', score: 0 }
    ]
  },

  // --- KEMENKES ---
  {
    id: 'skb-kemenkes-1', subtest: 'SKB', instansi: 'KEMENKES', topic: 'Kesehatan Masyarakat & Epidemiologi',
    question: 'Upaya pencegahan penyakit yang dilakukan pada fase sebelum seseorang terpapar agen penyakit melalui imunisasi, promosi kesehatan, dan perbaikan sanitasi lingkungan termasuk tingkat pencegahan ....',
    hint: 'Dilakukan sebelum orang sakit atau terpapar.',
    explanation: 'Pencegahan primer (primary prevention) bertujuan mencegah timbulnya penyakit pada individu sehat melalui promosi kesehatan dan perlindungan spesifik seperti imunisasi.',
    options: [
      { text: 'Pencegahan Primer (Primary Prevention)', score: 5 },
      { text: 'Pencegahan Sekunder (Secondary Prevention)', score: 0 },
      { text: 'Pencegahan Tersier (Tertiary Prevention)', score: 0 },
      { text: 'Rehabilitasi Medik Lanjutan', score: 0 },
      { text: 'Surveilans Kematian Maternal', score: 0 }
    ]
  },
  {
    id: 'skb-kemenkes-2', subtest: 'SKB', instansi: 'KEMENKES', topic: 'Keselamatan Pasien (Patient Safety)',
    question: 'Langkah pertama dalam Enam Sasaran Keselamatan Pasien di fasilitas pelayanan kesehatan untuk mencegah kesalahan pemberian obat maupun tindakan medis adalah ....',
    hint: 'Gunakan minimal dua penanda identitas pasien (bukan nomor kamar).',
    explanation: 'Sasaran Keselamatan Pasien pertama adalah mengidentifikasi pasien dengan benar menggunakan minimal dua identitas unik (mis. nama lengkap dan tanggal lahir/rekam medis).',
    options: [
      { text: 'Mengidentifikasi pasien dengan benar menggunakan minimal dua penanda identitas', score: 5 },
      { text: 'Menanyakan warna favorit pasien di ruang tunggu', score: 0 },
      { text: 'Menggunakan nomor kamar rawat inap sebagai satu-satunya identitas', score: 0 },
      { text: 'Mengabaikan gelang identitas pada pasien yang sudah dikenal', score: 0 },
      { text: 'Menunggu tindakan selesai baru mencocokkan nama pasien', score: 0 }
    ]
  },
  {
    id: 'skb-kemenkes-3', subtest: 'SKB', instansi: 'KEMENKES', topic: 'Promosi & Pencegahan Infeksi',
    question: 'Sesuai pedoman WHO Five Moments for Hand Hygiene, kapan petugas kesehatan wajib membersihkan tangan saat merawat pasien?',
    hint: 'Sebelum kontak/tindakan aseptik, dan sesudah terpapar cairan/kontak pasien/lingkungan.',
    explanation: 'Lima momen cuci tangan WHO meliputi: sebelum kontak pasien, sebelum tindakan aseptik, setelah risiko terpapar cairan tubuh, setelah kontak pasien, dan setelah kontak lingkungan sekitar pasien.',
    options: [
      { text: 'Sebelum kontak pasien, sebelum tindakan aseptik, setelah risiko cairan tubuh, setelah kontak pasien, dan setelah kontak lingkungan pasien', score: 5 },
      { text: 'Hanya sekali saat datang dan sekali saat pulang kerja', score: 0 },
      { text: 'Hanya apabila tangan terlihat kotor oleh noda', score: 0 },
      { text: 'Cukup memakai sarung tangan tanpa mencuci tangan sesudahnya', score: 0 },
      { text: 'Hanya setelah melakukan tindakan operasi besar', score: 0 }
    ]
  },

  // --- BGN ---
  {
    id: 'skb-bgn-1', subtest: 'SKB', instansi: 'BGN', topic: 'Kelembagaan Badan Gizi Nasional (Perpres 83/2024)',
    question: 'Badan Gizi Nasional (BGN) yang dibentuk melalui Perpres Nomor 83 Tahun 2024 memiliki tugas utama melaksanakan tugas pemerintahan di bidang ....',
    hint: 'Berfokus pada pemenuhan gizi nasional.',
    explanation: 'Sesuai Perpres No. 83 Tahun 2024, Badan Gizi Nasional melaksanakan tugas pemerintahan di bidang pemenuhan gizi nasional.',
    options: [
      { text: 'Pemenuhan gizi nasional', score: 5 },
      { text: 'Pengawasan pasar modal dan perbankan', score: 0 },
      { text: 'Pengaturan lalu lintas udara nasional', score: 0 },
      { text: 'Penerbitan paspor dan izin tinggal asing', score: 0 },
      { text: 'Penyelenggaraan pemilu legislatif', score: 0 }
    ]
  },
  {
    id: 'skb-bgn-2', subtest: 'SKB', instansi: 'BGN', topic: 'Konsep Gizi Seimbang (Isi Piringku)',
    question: 'Dalam panduan gizi seimbang "Isi Piringku" Kementerian Kesehatan untuk satu porsi makan utama orang dewasa, pembagian komposisi piring yang tepat adalah ....',
    hint: 'Setengah piring sayur+buah, setengah piring makanan pokok+lauk.',
    explanation: 'Isi Piringku merekomendasikan 50% piring berisi sayuran (2/3 dari setengah) dan buah (1/3), serta 50% berisi makanan pokok (2/3) dan lauk-pauk berprotein (1/3).',
    options: [
      { text: '50% sayur dan buah, serta 50% makanan pokok dan lauk-pauk berprotein', score: 5 },
      { text: '80% karbohidrat sederhana dan 20% minyak goreng', score: 0 },
      { text: '100% lauk hewani tanpa sayur dan buah', score: 0 },
      { text: '70% makanan ringan manis dan 30% minuman kemasan', score: 0 },
      { text: '50% garam/bumbu instan dan 50% lemak jenuh', score: 0 }
    ]
  },
  {
    id: 'skb-bgn-3', subtest: 'SKB', instansi: 'BGN', topic: 'Keamanan Pangan & HACCP',
    question: 'Dalam sistem manajemen keamanan pangan HACCP (Hazard Analysis and Critical Control Points), titik pada proses pengolahan makanan di mana pengendalian harus diterapkan untuk mencegah atau menghilangkan bahaya pangan disebut ....',
    hint: 'CCP dalam HACCP.',
    explanation: 'Critical Control Point (CCP / Titik Kendali Kritis) adalah tahapan proses di mana pengendalian esensial dilakukan untuk mencegah, menghilangkan, atau menurunkan bahaya keamanan pangan ke tingkat aman.',
    options: [
      { text: 'Titik Kendali Kritis (Critical Control Point / CCP)', score: 5 },
      { text: 'Titik Distribusi Komersial', score: 0 },
      { text: 'Titik Pengemasan Estetika', score: 0 },
      { text: 'Titik Penetapan Harga', score: 0 },
      { text: 'Titik Promosi Produk', score: 0 }
    ]
  },

  // --- BKKBN ---
  {
    id: 'skb-bkkbn-1', subtest: 'SKB', instansi: 'BKKBN', topic: 'Kependudukan & KB (UU 52/2009)',
    question: 'Kondisi ketika proporsi penduduk usia produktif (15–64 tahun) mencapai jumlah lebih besar dibandingkan penduduk usia nonproduktif sehingga rasio ketergantungan rendah disebut ....',
    hint: 'Peluang besar peningkatan ekonomi apabila SDM berkualitas.',
    explanation: 'Bonus Demografi terjadi saat rasio ketergantungan (dependency ratio) mencapai titik terendah karena dominasi penduduk usia produktif.',
    options: [
      { text: 'Bonus Demografi', score: 5 },
      { text: 'Transisi Inflasi', score: 0 },
      { text: 'Deflasi Penduduk', score: 0 },
      { text: 'Urbanisasi Primer', score: 0 },
      { text: 'Stagnasi Fertilitas', score: 0 }
    ]
  },
  {
    id: 'skb-bkkbn-2', subtest: 'SKB', instansi: 'BKKBN', topic: 'Percepatan Penurunan Stunting',
    question: 'Periode paling kritis dalam upaya pencegahan stunting pada anak yang mencakup masa kehamilan hingga anak berusia 2 tahun dikenal dengan istilah ....',
    hint: '270 hari masa kehamilan + 730 hari dua tahun pertama.',
    explanation: 'Periode 1.000 Hari Pertama Kehidupan (HPK) merupakan jendela emas pertumbuhan otak dan fisik anak untuk mencegah stunting secara efektif.',
    options: [
      { text: '1.000 Hari Pertama Kehidupan (HPK)', score: 5 },
      { text: '100 Hari Pertama Masa Sekolah Dasar', score: 0 },
      { text: '10 Tahun Pertama Usia Kerja', score: 0 },
      { text: '500 Hari Masa Remaja Akhir', score: 0 },
      { text: '2.000 Hari Pasca Pensiun', score: 0 }
    ]
  },
  {
    id: 'skb-bkkbn-3', subtest: 'SKB', instansi: 'BKKBN', topic: 'Indikator Demografi',
    question: 'Jumlah rata-rata anak yang dilahirkan oleh seorang perempuan selama masa reproduksinya (usia 15–49 tahun) dalam studi demografi disebut ....',
    hint: 'Disingkat TFR.',
    explanation: 'Total Fertility Rate (TFR / Angka Kelahiran Total) menunjukkan rata-rata jumlah anak yang akan dilahirkan seorang perempuan hingga akhir masa suburnya.',
    options: [
      { text: 'Total Fertility Rate (TFR)', score: 5 },
      { text: 'Crude Death Rate (CDR)', score: 0 },
      { text: 'Dependency Ratio', score: 0 },
      { text: 'Net Migration Rate', score: 0 },
      { text: 'Sex Ratio at Birth', score: 0 }
    ]
  },

  // --- KEMENTAN ---
  {
    id: 'skb-kementan-1', subtest: 'SKB', instansi: 'KEMENTAN', topic: 'Pengendalian Hama Terpadu (PHT)',
    question: 'Prinsip utama Pengendalian Hama Terpadu (PHT) dalam budi daya pertanian berkelanjutan adalah menggunakan pestisida kimia sebagai ....',
    hint: 'Utamakan pengendalian hayati, kultur teknis, dan varietas tahan.',
    explanation: 'PHT menempatkan pestisida kimia sebagai alternatif terakhir apabila populasi hama telah melewati ambang ekonomi dan cara nonkimia tidak mencukupi.',
    options: [
      { text: 'Alternatif terakhir apabila populasi hama melampaui ambang ekonomi', score: 5 },
      { text: 'Tindakan pencegahan rutin setiap hari tanpa pemantauan', score: 0 },
      { text: 'Satu-satunya cara membasmi seluruh serangga termasuk predator alami', score: 0 },
      { text: 'Pengganti pemupukan berimbang dan irigasi lahan', score: 0 },
      { text: 'Upaya meningkatkan kadar residu bahan aktif di hasil panen', score: 0 }
    ]
  },
  {
    id: 'skb-kementan-2', subtest: 'SKB', instansi: 'KEMENTAN', topic: 'Ketahanan Pangan Nasional (UU 18/2012)',
    question: 'Berdasarkan UU Nomor 18 Tahun 2012 tentang Pangan, tiga pilar utama ketahanan pangan adalah ketersediaan, keterjangkauan, serta ....',
    hint: 'Berkaitan dengan kualitas konsumsi dan nilai gizi.',
    explanation: 'Ketahanan pangan bertumpu pada ketersediaan (availability), keterjangkauan/akses (accessibility), dan pemanfaatan pangan/gizi (utilization).',
    options: [
      { text: 'Pemanfaatan pangan yang aman dan bergizi', score: 5 },
      { text: 'Ekspor seluruh bahan pokok ke luar negeri', score: 0 },
      { text: 'Ketergantungan penuh pada impor musiman', score: 0 },
      { text: 'Penimbunan komoditas oleh tengkulak', score: 0 },
      { text: 'Konversi lahan sawah produktif menjadi kawasan industri', score: 0 }
    ]
  },
  {
    id: 'skb-kementan-3', subtest: 'SKB', instansi: 'KEMENTAN', topic: 'Kesehatan Hewan & Zoonosis',
    question: 'Penyakit infeksius yang dapat menular secara alami dari hewan ke manusia maupun sebaliknya (seperti rabies dan flu burung) dalam bidang veteriner disebut ....',
    hint: 'Berasal dari kata "zoo" (hewan) dan "nosos" (penyakit).',
    explanation: 'Zoonosis adalah penyakit yang dapat ditularkan antara hewan dan manusia, sehingga pengawasannya memerlukan pendekatan One Health.',
    options: [
      { text: 'Zoonosis', score: 5 },
      { text: 'Simbiosis mutualisme', score: 0 },
      { text: 'Fotosintesis', score: 0 },
      { text: 'Hibridisasi tanaman', score: 0 },
      { text: 'Eutrofikasi', score: 0 }
    ]
  },

  // --- KEHUTANAN ---
  {
    id: 'skb-kehutanan-1', subtest: 'SKB', instansi: 'KEHUTANAN', topic: 'Konservasi & Perlindungan Hutan',
    question: 'Kawasan suaka alam yang memiliki kekhasan tumbuhan, satwa, dan ekosistemnya atau ekosistem tertentu yang perlu dilindungi dan perkembangannya berlangsung secara alami disebut ....',
    hint: 'Perlindungan ketat tanpa wisata massal bebas.',
    explanation: 'Cagar Alam adalah kawasan suaka alam dengan kekhasan flora, fauna, dan ekosistem yang perkembangannya berlangsung secara alami.',
    options: [
      { text: 'Cagar Alam', score: 5 },
      { text: 'Taman Wisata Alam', score: 0 },
      { text: 'Hutan Produksi Terbatas', score: 0 },
      { text: 'Taman Hutan Raya', score: 0 },
      { text: 'Hutan Lindung Gambut', score: 0 }
    ]
  },
  {
    id: 'skb-kehutanan-2', subtest: 'SKB', instansi: 'KEHUTANAN', topic: 'Fungsi Hutan (UU 41/1999)',
    question: 'Berdasarkan UU Nomor 41 Tahun 1999 tentang Kehutanan, tiga fungsi pokok hutan yang ditetapkan negara adalah fungsi konservasi, fungsi lindung, dan fungsi ....',
    hint: 'Hutan penghasil kayu dan hasil hutan bukan kayu secara lestari.',
    explanation: 'UU No. 41 Tahun 1999 mengklasifikasikan fungsi pokok hutan menjadi hutan konservasi, hutan lindung, dan hutan produksi.',
    options: [
      { text: 'Produksi', score: 5 },
      { text: 'Permukiman', score: 0 },
      { text: 'Industri berat', score: 0 },
      { text: 'Pertambangan terbuka', score: 0 },
      { text: 'Perdagangan bebas', score: 0 }
    ]
  },
  {
    id: 'skb-kehutanan-3', subtest: 'SKB', instansi: 'KEHUTANAN', topic: 'Pengendalian Karhutla (Manggala Agni)',
    question: 'Tiga komponen penyusun "Segitiga Api" dalam pencegahan dan pengendalian kebakaran hutan dan lahan (karhutla) adalah ....',
    hint: 'Tanpa salah satu dari ketiganya, api tidak akan menyala.',
    explanation: 'Segitiga Api terdiri atas panas (heat/sumber api), bahan bakar (fuel/biomassa), dan oksigen (oxygen). Pengendalian karhutla bekerja dengan memutus salah satu unsur tersebut.',
    options: [
      { text: 'Panas, bahan bakar, dan oksigen', score: 5 },
      { text: 'Nitrogen, karbon dioksida, dan air tanah', score: 0 },
      { text: 'Hujan, angin topan, dan kelembapan tinggi', score: 0 },
      { text: 'Pasir, tanah liat, dan batu kapur', score: 0 },
      { text: 'Pupuk kimia, pestisida, dan sinar bulan', score: 0 }
    ]
  },

  // --- KKP ---
  {
    id: 'skb-kkp-1', subtest: 'SKB', instansi: 'KKP', topic: 'Pengawasan Sumber Daya Kelautan',
    question: 'Istilah IUU Fishing yang menjadi fokus pemberantasan oleh pengawas perikanan KKP merupakan kepanjangan dari ....',
    hint: 'Penangkapan ikan secara ilegal, tidak dilaporkan, dan tidak diatur.',
    explanation: 'IUU Fishing berarti Illegal, Unreported, and Unregulated Fishing yang merugikan keberlanjutan sumber daya ikan dan ekonomi nasional.',
    options: [
      { text: 'Illegal, Unreported, and Unregulated Fishing', score: 5 },
      { text: 'International Underwater Utility Fishing', score: 0 },
      { text: 'Integrated Urban Utilization Fishing', score: 0 },
      { text: 'Industrial Unlimited Unchecked Fishing', score: 0 },
      { text: 'Internal Unverified Union Fishing', score: 0 }
    ]
  },
  {
    id: 'skb-kkp-2', subtest: 'SKB', instansi: 'KKP', topic: 'Hukum Laut & Wilayah Perairan',
    question: 'Sesuai UNCLOS 1982 yang diratifikasi Indonesia melalui UU Nomor 17 Tahun 1985, lebar maksimum Zona Ekonomi Eksklusif (ZEE) yang diukur dari garis pangkal laut adalah ....',
    hint: 'Dua ratus mil laut.',
    explanation: 'Lebar Laut Teritorial adalah 12 mil laut, sedangkan Zona Ekonomi Eksklusif (ZEE) dapat ditarik hingga 200 mil laut dari garis pangkal.',
    options: [
      { text: '200 mil laut', score: 5 },
      { text: '12 mil laut', score: 0 },
      { text: '24 mil laut', score: 0 },
      { text: '50 mil laut', score: 0 },
      { text: '500 mil laut', score: 0 }
    ]
  },
  {
    id: 'skb-kkp-3', subtest: 'SKB', instansi: 'KKP', topic: 'Ekonomi Biru (Blue Economy)',
    question: 'Berikut ini yang paling mencerminkan kebijakan Ekonomi Biru (Blue Economy) KKP dalam menjaga keberlanjutan ekosistem laut adalah ....',
    hint: 'Menyeimbangkan pemanfaatan ekonomi dengan daya dukung ekologi.',
    explanation: 'Ekonomi biru mengutamakan kelestarian laut (seperti perluasan kawasan konservasi laut dan penangkapan ikan terukur berbasis kuota) seiring peningkatan ekonomi masyarakat pesisir.',
    options: [
      { text: 'Penangkapan ikan terukur berbasis kuota dan perluasan kawasan konservasi laut', score: 5 },
      { text: 'Penggunaan pukat harimau di seluruh terumbu karang dangkal', score: 0 },
      { text: 'Penangkapan ikan menggunakan bahan peledak untuk efisiensi biaya', score: 0 },
      { text: 'Penebangan hutan mangrove untuk tambak tanpa penyangga ekologi', score: 0 },
      { text: 'Pembuangan limbah industri langsung ke teluk tanpa pengolahan', score: 0 }
    ]
  },

  // --- KOP ---
  {
    id: 'skb-kop-1', subtest: 'SKB', instansi: 'KOP', topic: 'UU Perkoperasian (UU No. 25 Tahun 1992)',
    question: 'Berdasarkan UU Nomor 25 Tahun 1992 tentang Perkoperasian, pemegang kekuasaan tertinggi dalam organisasi koperasi adalah ....',
    hint: 'Dilaksanakan sekurang-kurangnya sekali setahun oleh seluruh anggota.',
    explanation: 'Rapat Anggota (RAT) adalah pemegang kekuasaan tertinggi dalam koperasi; perangkat organisasi lainnya adalah Pengurus dan Pengawas.',
    options: [
      { text: 'Rapat Anggota', score: 5 },
      { text: 'Pengurus Harian', score: 0 },
      { text: 'Dewan Pengawas Internal', score: 0 },
      { text: 'Notaris Pendiri Koperasi', score: 0 },
      { text: 'Kreditur Perbankan', score: 0 }
    ]
  },
  {
    id: 'skb-kop-2', subtest: 'SKB', instansi: 'KOP', topic: 'Prinsip Koperasi',
    question: 'Perbedaan mendasar prinsip pembagian Sisa Hasil Usaha (SHU) pada koperasi dibandingkan pembagian dividen pada perseroan terbatas (PT) adalah bahwa SHU dibagi sebanding dengan ....',
    hint: 'Bukan semata besarnya saham, tetapi partisipasi anggota.',
    explanation: 'SHU koperasi dibagikan kepada anggota sebanding dengan besarnya jasa usaha/partisipasi masing-masing anggota dalam koperasi.',
    options: [
      { text: 'Besarnya jasa usaha dan partisipasi masing-masing anggota', score: 5 },
      { text: 'Jumlah kredit macet yang dimiliki pengurus', score: 0 },
      { text: 'Nilai kapitalisasi saham di bursa efek saja', score: 0 },
      { text: 'Lamanya jabatan ketua koperasi tanpa evaluasi', score: 0 },
      { text: 'Besaran pajak daerah yang dibayar masyarakat sekitar', score: 0 }
    ]
  },
  {
    id: 'skb-kop-3', subtest: 'SKB', instansi: 'KOP', topic: 'Hak Suara Anggota Koperasi',
    question: 'Prinsip pengelolaan koperasi secara demokratis diwujudkan melalui aturan pemungutan suara pada Rapat Anggota, yaitu ....',
    hint: 'One member, one vote.',
    explanation: 'Dalam koperasi berlaku prinsip satu anggota satu suara (one member, one vote), tidak bergantung pada besar kecilnya simpanan atau modal anggota.',
    options: [
      { text: 'Satu anggota memiliki satu hak suara', score: 5 },
      { text: 'Satu lembar saham menentukan hak veto mutlak', score: 0 },
      { text: 'Hanya pemilik simpanan terbesar yang boleh memilih', score: 0 },
      { text: 'Suara pengurus otomatis bernilai sepuluh kali lipat anggota', score: 0 },
      { text: 'Hak suara ditentukan berdasarkan urutan pendaftaran di notaris', score: 0 }
    ]
  },

  // --- KEMLU ---
  {
    id: 'skb-kemlu-1', subtest: 'SKB', instansi: 'KEMLU', topic: 'Politik Luar Negeri Indonesia',
    question: 'Prinsip politik luar negeri Republik Indonesia yang ditegaskan dalam UU Nomor 37 Tahun 1999 tentang Hubungan Luar Negeri adalah ....',
    hint: 'Tidak memihak blok kekuatan dan berperan aktif bagi perdamaian dunia.',
    explanation: 'Politik luar negeri Indonesia bersifat Bebas Aktif: bebas menentukan sikap/kebijakan berdasarkan kepentingan nasional dan aktif memperjuangkan perdamaian dunia.',
    options: [
      { text: 'Bebas dan Aktif', score: 5 },
      { text: 'Isolasionis dan Netral Pasif', score: 0 },
      { text: 'Alergi Multilateral dan Bilateral', score: 0 },
      { text: 'Alianis Pakta Militer Tetap', score: 0 },
      { text: 'Proteksionis Tertutup', score: 0 }
    ]
  },
  {
    id: 'skb-kemlu-2', subtest: 'SKB', instansi: 'KEMLU', topic: 'Hukum Diplomatik (Konvensi Wina 1961)',
    question: 'Menurut Konvensi Wina 1961 tentang Hubungan Diplomatik, persetujuan terlebih dahulu yang diberikan oleh negara penerima (receiving state) terhadap calon kepala perwakilan asing yang diajukan disebut ....',
    hint: 'Istilah Prancis: agrément.',
    explanation: 'Agrément adalah persetujuan negara penerima terhadap calon duta besar/kepala perwakilan sebelum pengangkatan resmi dilakukan.',
    options: [
      { text: 'Agrément', score: 5 },
      { text: 'Persona non grata', score: 0 },
      { text: 'Ekstradisi', score: 0 },
      { text: 'Ratifikasi', score: 0 },
      { text: 'Arbitrase', score: 0 }
    ]
  },
  {
    id: 'skb-kemlu-3', subtest: 'SKB', instansi: 'KEMLU', topic: 'Diplomasi Multilateral ASEAN',
    question: 'Dokumen konstitusional yang menjadi landasan hukum bagi berdirinya Komunitas ASEAN dan memuat prinsip non-intervensi serta pengambilan keputusan secara musyawarah dan konsensus adalah ....',
    hint: 'Ditandatangani di Singapura tahun 2007.',
    explanation: 'Piagam ASEAN (ASEAN Charter) memberikan status hukum dan kerangka kelembagaan bagi ASEAN dengan prinsip konsultasi dan konsensus.',
    options: [
      { text: 'Piagam ASEAN (ASEAN Charter)', score: 5 },
      { text: 'Protokol Kyoto', score: 0 },
      { text: 'Konvensi Jenewa 1949', score: 0 },
      { text: 'Perjanjian Bretton Woods', score: 0 },
      { text: 'Deklarasi Djuanda 1957', score: 0 }
    ]
  },

  // --- KEMENAG ---
  {
    id: 'skb-kemenag-1', subtest: 'SKB', instansi: 'KEMENAG', topic: 'Moderasi Beragama',
    question: 'Berikut ini yang merupakan EMPAT indikator utama Moderasi Beragama yang dijadikan acuan Kementerian Agama adalah ....',
    hint: 'Kebangsaan, toleransi, anti kekerasan, dan akomodatif terhadap budaya lokal.',
    explanation: 'Empat indikator Moderasi Beragama Kemenag: komitmen kebangsaan, toleransi, anti kekerasan, dan penerimaan/akomodatif terhadap tradisi/budaya lokal.',
    options: [
      { text: 'Komitmen kebangsaan, toleransi, anti kekerasan, dan akomodatif terhadap budaya lokal', score: 5 },
      { text: 'Eksklusivisme, fanatisme kelompok, penolakan budaya, dan konfrontasi', score: 0 },
      { text: 'Penyeragaman ajaran, sentralisasi dakwah, dan pembatasan dialog lintas iman', score: 0 },
      { text: 'Kompetisi doktrin, segregasi sosial, dan politisasi identitas', score: 0 },
      { text: 'Netralitas pasif tanpa pembinaan kerukunan umat beragama', score: 0 }
    ]
  },
  {
    id: 'skb-kemenag-2', subtest: 'SKB', instansi: 'KEMENAG', topic: 'Pelayanan Keagamaan & Inklusivitas',
    question: 'Sebagai ASN Kementerian Agama, ketika melayani dua kelompok masyarakat dengan latar belakang tradisi keagamaan berbeda yang meminta fasilitas ruang dialog, sikap profesional yang tepat adalah ....',
    hint: 'Adil, tidak memihak, dan mengutamakan kerukunan.',
    explanation: 'ASN Kemenag wajib bersikap adil, melayani semua warga secara setara tanpa diskriminasi, serta memfasilitasi dialog untuk memperkuat kerukunan umat beragama.',
    options: [
      { text: 'Memfasilitasi keduanya secara adil dan proporsional sesuai ketentuan demi menjaga kerukunan', score: 5 },
      { text: 'Hanya memprioritaskan kelompok yang sepaham dengan latar belakang pribadi', score: 0 },
      { text: 'Menolak keduanya karena khawatir muncul perbedaan pendapat', score: 0 },
      { text: 'Membatasi akses kelompok minoritas tanpa dasar regulasi', score: 0 },
      { text: 'Membiarkan kedua kelompok berdebat terbuka di media sosial', score: 0 }
    ]
  },
  {
    id: 'skb-kemenag-3', subtest: 'SKB', instansi: 'KEMENAG', topic: 'Tata Kelola Layanan Publik Kemenag',
    question: 'Lembaga pemerintah nonstruktural yang dibentuk oleh undang-undang untuk mengelola dan mengembangkan keuangan haji secara transparan dan akuntabel di Indonesia adalah ....',
    hint: 'Disingkat BPKH.',
    explanation: 'Badan Pengelola Keuangan Haji (BPKH) bertugas mengelola keuangan haji berdasarkan prinsip syariah, kehati-hatian, manfaat, nirlaba, transparan, dan akuntabel.',
    options: [
      { text: 'Badan Pengelola Keuangan Haji (BPKH)', score: 5 },
      { text: 'Otoritas Jasa Keuangan (OJK)', score: 0 },
      { text: 'Lembaga Penjamin Simpanan (LPS)', score: 0 },
      { text: 'Badan Amil Zakat Nasional (BAZNAS)', score: 0 },
      { text: 'Badan Pemeriksa Keuangan (BPK)', score: 0 }
    ]
  },

  // --- PEMDA_UMUM ---
  {
    id: 'skb-pemda-1', subtest: 'SKB', instansi: 'PEMDA_UMUM', topic: 'Manajemen ASN (UU No. 20 Tahun 2023)',
    question: 'Berdasarkan UU Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara, nilai dasar ASN yang wajib dipegang teguh oleh seluruh pegawai ASN dalam pelayanan publik dirumuskan dalam akronim ....',
    hint: 'Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif.',
    explanation: 'UU No. 20 Tahun 2023 menetapkan nilai dasar ASN BerAKHLAK sebagai standar perilaku seluruh pegawai ASN.',
    options: [
      { text: 'BerAKHLAK', score: 5 },
      { text: 'ANEKA', score: 0 },
      { text: 'PANCA PRASETYA', score: 0 },
      { text: 'TRI DHARMA ASN', score: 0 },
      { text: 'REFORMASI BIROKRASI', score: 0 }
    ]
  },
  {
    id: 'skb-pemda-2', subtest: 'SKB', instansi: 'PEMDA_UMUM', topic: 'Pelayanan Publik (UU No. 25 Tahun 2009)',
    question: 'Menurut UU Nomor 25 Tahun 2009 tentang Pelayanan Publik, komponen standar pelayanan yang berkaitan dengan pengelolaan pelayanan di internal organisasi (di balik layar) disebut ....',
    hint: 'Lawannya adalah Service Delivery.',
    explanation: 'Komponen standar pelayanan publik terbagi menjadi Service Delivery (penyampaian layanan) dan Manufacturing (pengelolaan pelayanan internal).',
    options: [
      { text: 'Manufacturing', score: 5 },
      { text: 'Outsourcing', score: 0 },
      { text: 'Budgeting', score: 0 },
      { text: 'Auditing', score: 0 },
      { text: 'Monitoring', score: 0 }
    ]
  },
  {
    id: 'skb-pemda-3', subtest: 'SKB', instansi: 'PEMDA_UMUM', topic: 'Kearsipan (UU No. 43 Tahun 2009)',
    question: 'Berdasarkan UU Nomor 43 Tahun 2009 tentang Kearsipan, arsip yang frekuensi penggunaannya tinggi dan terus-menerus diperlukan dalam penyelenggaraan administrasi sehari-hari pada unit pengolah disebut ....',
    hint: 'Masih aktif digunakan sehari-hari di unit kerja.',
    explanation: 'Arsip aktif adalah arsip yang frekuensi penggunaannya tinggi dan terus-menerus dipakai dalam kegiatan administrasi sehari-hari.',
    options: [
      { text: 'Arsip Aktif', score: 5 },
      { text: 'Arsip Inaktif', score: 0 },
      { text: 'Arsip Statis', score: 0 },
      { text: 'Arsip Terjaga', score: 0 },
      { text: 'Arsip Duplikasi', score: 0 }
    ]
  }
];
