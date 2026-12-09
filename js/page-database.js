/* ===== HALAMAN: DATABASE PENYEWA (kode 'd') ===== */
let DB_CARI = '';
PAGES.d = {
  html: `
    <h2 class="text-xl lg:text-2xl font-black">Database Penyewa</h2>
    <p class="text-xs text-slate-500 mt-1">Semua data penyewa, termasuk yang sudah keluar.</p>
    <input id="dbCari" class="inp mt-3" placeholder="Cari nama, kos, kamar, atau HP" oninput="DB_CARI=this.value;rDatabase()" />
    <div id="ld" class="mt-4"></div>
  `,
  render: rDatabase
};

// Buka form tambah penyewa dengan data penyewa lama sudah terisi
function isiSewaLagi(i) {
  const p = P[i];
  if (!p) return;
  tutup();
  T('p');
  $('pn').value = p.n;
  $('ph').value = p.hp || '';
  KT_SEWA_ULANG = p.kt || '';
}

// Ringkasan tagihan penyewa dari semua tagihan (G) yang namanya sama
// ada: punya minimal satu tagihan; sisa: total sisa tagihan yang belum dibayar
function ringkasTagihan(p) {
  return { ada: !!p.lunas, sisa: Number(p.sisa) || 0 };
}

function rDatabase() {
  const el = $('ld');
  if (!el) return;
  if ($('dbCari')) $('dbCari').value = DB_CARI;
  if (!P.length) {
    el.innerHTML = `<div class='card text-center text-sm text-slate-500'>Belum ada data penyewa.</div>`;
    return;
  }
  const cari = DB_CARI.trim().toLowerCase();
  const dataKos = p => p.kos || (K.find(k => k.nm == p.km) || {}).kos || 'Bina Asri';
  const urut = P.slice()
    .filter(p => !cari || [p.n, dataKos(p), p.km, p.hp].join(' ').toLowerCase().indexOf(cari) >= 0)
    .sort((a, b) => (a.st == 'Aktif' ? 0 : 1) - (b.st == 'Aktif' ? 0 : 1));
  if (!urut.length) {
    el.innerHTML = `<div class='card text-center text-sm text-slate-500'>Tidak ada penyewa yang cocok.</div>`;
    return;
  }
  const kolom = ['Nama', 'Kos', 'Kamar', 'HP', 'Mulai', 'Keluar', 'Status', 'Lunas', 'Sisa Tagihan', 'Aksi'];
  const baris = urut.map(p => {
    const r = ringkasTagihan(p);
    const lunasTxt = !r.ada
      ? `<span class='text-slate-500'>Tidak ada tagihan</span>`
      : r.sisa > 0
        ? `<span class='font-bold text-red-600'>BELUM</span>`
        : `<span class='font-bold text-green-600'>LUNAS</span>`;
    const sisaTxt = r.ada && r.sisa > 0 ? esc(rp(r.sisa)) : '-';
    return [
      esc(p.n),
      esc(dataKos(p)),
      esc(p.km),
      esc(p.hp || '-'),
      esc(fTgl(p.mulai)),
      p.tglKeluar ? esc(fTgl(p.tglKeluar)) : '-',
      p.st == 'Keluar' ? 'KELUAR' : 'AKTIF',
      lunasTxt,
      sisaTxt,
      p.st == 'Keluar' ? `<button onclick='isiSewaLagi(${P.indexOf(p)})' class='text-xs font-semibold text-green-700 mr-3'>Sewa lagi</button><button onclick='hapusPenyewa(${P.indexOf(p)})' class='text-xs font-semibold text-red-600'>Hapus</button>` : ''
    ];
  });
  el.innerHTML = `<div class='overflow-x-auto'><table class='w-full text-sm'><thead><tr>${kolom.map(h => `<th class='text-left p-2 border-b text-xs text-slate-500'>${h}</th>`).join('')}</tr></thead><tbody>${baris.map(r => `<tr>${r.map(c => `<td class='p-2 border-b'>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
