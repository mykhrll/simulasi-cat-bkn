import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const sourceUrl = 'https://api-rekrutmen.bkn.go.id/portal/api/tahapan';
const outputPath = resolve('data/sscasn-timeline.json');

function formatDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || '');
  if (!match) return '';
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(date);
}

function formatRange(start, end) {
  const startDate = formatDate(start);
  const endDate = formatDate(end);
  return startDate && endDate ? `${startDate}–${endDate} ${end.slice(0, 4)}` : 'Tanggal belum diumumkan';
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

function normalize(payload) {
  const records = (Array.isArray(payload.data) ? payload.data : []).filter(record =>
    record.event_nama === 'Seleksi CASN Nasional 2026' &&
    record.jenis_pengadaan_nama === 'CPNS' &&
    Array.isArray(record.rekrutmen_tahapan)
  );
  if (records.length === 0) throw new Error('Data CPNS nasional tidak ditemukan pada API SSCASN.');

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
    const stage = [...variants.values()].sort((left, right) => right.count - left.count)[0].stage;
    return { name, stage };
  }).sort((left, right) => (left.stage.urutan || 0) - (right.stage.urutan || 0));

  const timeline = officialStages.map(({ name, stage }) => ({
    date: formatRange(stage.tanggal_mulai, stage.tanggal_akhir),
    status: stageStatus(name),
    title: name === 'Pendaftaran' ? 'Pendaftaran, Pembuatan Akun & Verifikasi Liveness' : name,
    desc: describeStage(name)
  }));
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date());
  const highlights = officialStages
    .filter(({ stage }) => (stage.tanggal_akhir || '').slice(0, 10) >= today)
    .slice(0, 3)
    .map(({ name, stage }) => ({
      title: name,
      body: `${formatRange(stage.tanggal_mulai, stage.tanggal_akhir)}. Lihat detail terbaru di portal resmi SSCASN BKN.`
    }));
  const updatedAtWib = new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Jakarta'
  }).format(new Date());

  return {
    sourceBadge: 'Data Resmi SSCASN BKN',
    updatedAtWib: `${updatedAtWib} WIB`,
    fetchedAt: Date.now(),
    timeline,
    highlights,
    citations: [{ uri: 'https://sscasn.bkn.go.id/', title: 'Portal Resmi SSCASN BKN — Timeline Pengadaan' }]
  };
}

const response = await fetch(sourceUrl, { headers: { Accept: 'application/json' } });
if (!response.ok) throw new Error(`API SSCASN mengembalikan HTTP ${response.status}.`);
const nextData = normalize(await response.json());

let previousData;
try {
  previousData = JSON.parse(await readFile(outputPath, 'utf8'));
} catch {}

const changed = JSON.stringify(previousData?.timeline) !== JSON.stringify(nextData.timeline) ||
  JSON.stringify(previousData?.highlights) !== JSON.stringify(nextData.highlights);
if (changed) {
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(nextData, null, 2)}\n`, 'utf8');
  console.log(`Timeline SSCASN berubah: ${nextData.timeline.length} tahap disimpan.`);
} else {
  console.log('Timeline SSCASN tidak berubah; deployment Pages dilewati.');
}

if (process.env.GITHUB_OUTPUT) {
  await appendFile(process.env.GITHUB_OUTPUT, `changed=${changed}\n`);
}
