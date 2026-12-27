const BKN_TIMELINE_API = 'https://api-rekrutmen.bkn.go.id/portal/api/tahapan';
const SSCASN_PORTAL_URL = 'https://sscasn.bkn.go.id/';
const ALLOWED_ORIGIN = 'https://mykhrll.github.io';
const UPSTREAM_TIMEOUT_MS = 10000;

const BASE_HEADERS = {
  Vary: 'Origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
};

function getCorsHeaders(origin) {
  if (origin !== ALLOWED_ORIGIN) return { ...BASE_HEADERS };
  return {
    ...BASE_HEADERS,
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Access-Control-Max-Age': '86400',
  };
}

function formatDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || '');
  if (!match) return '';
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(date);
}

function formatRange(start, end) {
  const startDate = formatDate(start);
  const endDate = formatDate(end);
  if (!startDate || !endDate) return 'Tanggal belum diumumkan';
  const startYear = String(start).slice(0, 4);
  const endYear = String(end).slice(0, 4);
  if (startYear && endYear && startYear !== endYear) {
    return `${startDate} ${startYear}–${endDate} ${endYear}`;
  }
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

function normalizeTimeline(payload) {
  const records = (Array.isArray(payload?.data) ? payload.data : []).filter(
    (record) =>
      record?.event_nama === 'Seleksi CASN Nasional 2026' &&
      record?.jenis_pengadaan_nama === 'CPNS' &&
      Array.isArray(record.rekrutmen_tahapan)
  );
  if (records.length === 0) {
    throw new Error('Data CPNS nasional Seleksi CASN Nasional 2026 tidak ditemukan pada API SSCASN.');
  }

  const stagesByName = new Map();
  for (const record of records) {
    for (const stage of record.rekrutmen_tahapan) {
      const name = String(stage?.nama || '').replace(/\s+/g, ' ').trim();
      if (!name) continue;
      if (!stagesByName.has(name)) stagesByName.set(name, new Map());
      const dateKey = `${stage.tanggal_mulai || ''}|${stage.tanggal_akhir || ''}`;
      const variants = stagesByName.get(name);
      const current = variants.get(dateKey) || { stage, dateKey, count: 0 };
      current.count += 1;
      variants.set(dateKey, current);
    }
  }

  const officialStages = [...stagesByName.entries()]
    .map(([name, variants]) => {
      const selected = [...variants.values()].sort((left, right) => {
        if (right.count !== left.count) return right.count - left.count;
        return right.dateKey.localeCompare(left.dateKey);
      })[0];
      return { name, stage: selected.stage, matchingInstitutions: selected.count };
    })
    .sort((left, right) => {
      const orderDiff = (Number(left.stage.urutan) || 0) - (Number(right.stage.urutan) || 0);
      if (orderDiff !== 0) return orderDiff;
      return left.name.localeCompare(right.name, 'id');
    });

  if (officialStages.length === 0) {
    throw new Error('Tahapan CPNS nasional kosong setelah normalisasi.');
  }

  const timeline = officialStages.map(({ name, stage }) => ({
    date: formatRange(stage.tanggal_mulai, stage.tanggal_akhir),
    status: stageStatus(name),
    title: name === 'Pendaftaran' ? 'Pendaftaran, Pembuatan Akun & Verifikasi Liveness' : name,
    desc: describeStage(name),
  }));

  const now = new Date();
  const todayWib = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(now);
  const upcomingStages = officialStages.filter(
    ({ stage }) => String(stage.tanggal_akhir || '').slice(0, 10) >= todayWib
  );
  const highlightSource = upcomingStages.length > 0 ? upcomingStages : officialStages;
  const highlights = highlightSource.slice(0, 3).map(({ name, stage }) => ({
    title: name,
    body: `${formatRange(stage.tanggal_mulai, stage.tanggal_akhir)}. Lihat detail terbaru di portal resmi SSCASN BKN.`,
  }));

  const updatedAtWib = new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Jakarta',
  }).format(now);

  return {
    source: 'live',
    sourceBadge: 'Live Resmi SSCASN BKN',
    sourceUrl: SSCASN_PORTAL_URL,
    updatedAtWib: `${updatedAtWib} WIB`,
    fetchedAt: now.getTime(),
    institutionCount: records.length,
    timeline,
    highlights,
    citations: [
      {
        uri: SSCASN_PORTAL_URL,
        title: 'Portal Resmi SSCASN BKN — Timeline Pengadaan',
      },
    ],
  };
}

function jsonResponse(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...headers,
    },
  });
}

export async function OPTIONS(request) {
  const origin = request.headers.get('origin') || '';
  if (origin !== ALLOWED_ORIGIN) {
    return jsonResponse(
      { error: 'Origin not allowed' },
      403,
      { ...BASE_HEADERS, 'Cache-Control': 'no-store' }
    );
  }
  return new Response(null, {
    status: 204,
    headers: getCorsHeaders(origin),
  });
}

export async function GET(request) {
  const origin = request.headers.get('origin') || '';
  if (origin && origin !== ALLOWED_ORIGIN) {
    return jsonResponse(
      { error: 'Origin not allowed' },
      403,
      { ...BASE_HEADERS, 'Cache-Control': 'no-store' }
    );
  }

  const corsHeaders = getCorsHeaders(origin);

  try {
    const response = await fetch(BKN_TIMELINE_API, {
      headers: {
        Accept: 'application/json',
        Origin: 'https://sscasn.bkn.go.id',
        Referer: SSCASN_PORTAL_URL,
      },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error(`BKN timeline API returned HTTP ${response.status}`);
      return jsonResponse(
        {
          error: 'Official SSCASN timeline is temporarily unavailable',
          upstreamStatus: response.status,
          sourceUrl: SSCASN_PORTAL_URL,
        },
        502,
        { ...corsHeaders, 'Cache-Control': 'no-store' }
      );
    }

    const payload = await response.json();
    const normalized = normalizeTimeline(payload);

    return jsonResponse(normalized, 200, {
      ...corsHeaders,
      'Cache-Control': 'public, max-age=60, s-maxage=120, stale-while-revalidate=300',
    });
  } catch (error) {
    console.error(
      'Failed to fetch or normalize official SSCASN timeline:',
      error instanceof Error ? error.message : 'Unknown error'
    );
    return jsonResponse(
      {
        error: 'Official SSCASN timeline is temporarily unavailable',
        sourceUrl: SSCASN_PORTAL_URL,
      },
      502,
      { ...corsHeaders, 'Cache-Control': 'no-store' }
    );
  }
}
