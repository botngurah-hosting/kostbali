/* ===== HALAMAN: BERANDA / RINGKASAN (kode 'h') ===== */
PAGES.h = {
  html: `
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 class="text-xl lg:text-2xl font-black">Ringkasan</h2>
        <p class="text-xs text-slate-500">Uang masuk dihitung dari TANGGAL BAYAR, bukan bulan tagihan.</p>
      </div>
      <div class="flex gap-2">
        <select id="pb" class="inp !mt-0 !w-auto" onchange="rDash()"></select><select id="pt" class="inp !mt-0 !w-auto" onchange="rDash()"></select>
      </div>
    </div>
    <div id="stat" class="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4"></div>
    <div id="perkos" class="grid sm:grid-cols-2 gap-3 mt-3"></div>
    <div class="grid lg:grid-cols-3 gap-3 mt-3">
      <div id="bars" class="card lg:col-span-2"></div>
      <div id="hunian" class="card"></div>
    </div>
    <div id="kosong" class="card mt-3"></div>
    <div class="flex items-center justify-between mt-6">
      <h3 class="font-bold text-lg">Rincian per tahun</h3>
      <select id="ptTahun" class="inp !mt-0 !w-auto" onchange="rDash()"></select>
    </div>
    <div id="thn" class="card mt-2"></div>
    <div id="bln" class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 mt-3"></div>
  `,
  render: rDash
};

function rDash() {
  const b = +$('pb').value, y = +$('pt').value, yt = +$('ptTahun').value;
  let masuk = 0;
  B.forEach(bb => {
    if (!sah(bb)) return;
    const t = tb(bb);
    if (t.m == b && t.y == y) masuk += bb.j;
  });
  const keluar = E.filter(x => x.b == b && x.y == y).reduce((a, x) => a + x.j, 0);
  const sisa = G.filter(x => ada(x.n) && x.s == 'K').reduce((a, x) => a + (x.j - x.u), 0);
  const saldo = masuk - keluar;
  const st = (l, v, c, bd) => `<div class='card border-l-4 ${bd}'><p class='text-xs font-semibold text-slate-500'>${l}</p><b class='block text-lg lg:text-2xl mt-1 ${c}'>${rp(v)}</b></div>`;
  $('stat').innerHTML =
    st('Uang Masuk', masuk, 'text-green-600', 'border-l-green-500') +
    st('Sisa Tagihan', sisa, 'text-red-600', 'border-l-red-500') +
    st('Pengeluaran', keluar, 'text-purple-600', 'border-l-purple-500') +
    st('Sisa Bersih', saldo, 'text-blue-600', 'border-l-blue-500');
  const mx = Math.max(masuk, keluar, Math.abs(saldo), sisa, 1);
  const bar = (l, v, c) => `<div class='mb-3'><div class='flex justify-between text-sm'><span class='font-semibold'>${l}</span><span>${rp(v)}</span></div><div class='bg-slate-100 rounded-full h-2.5 mt-1'><div class='${c} h-2.5 rounded-full' style='width:${(Math.abs(v) / mx) * 100}%'></div></div></div>`;
  $('bars').innerHTML =
    `<h3 class='font-bold mb-3'>${BLN[b]} ${y}</h3>` +
    bar('Masuk', masuk, 'bg-green-500') +
    bar('Pengeluaran', keluar, 'bg-purple-500') +
    bar('Sisa Bersih', saldo, 'bg-blue-500') +
    bar('Sisa Tagihan (semua)', sisa, 'bg-red-500');
  const aktif = P.filter(p => p.st == 'Aktif').length, tot = K.length, kosong = Math.max(tot - aktif, 0), pct = tot ? Math.min(100, (aktif / tot) * 100) : 0;
  $('hunian').innerHTML =
    `<h3 class='font-bold mb-3'>Hunian</h3><div class='grid grid-cols-3 text-center gap-2'><div><b class='text-2xl'>${tot}</b><p class='text-xs text-slate-500'>Kamar</p></div><div><b class='text-2xl text-blue-600'>${aktif}</b><p class='text-xs text-slate-500'>Terisi</p></div><div><b class='text-2xl text-slate-400'>${kosong}</b><p class='text-xs text-slate-500'>Kosong</p></div></div><div class='bg-slate-100 rounded-full h-2.5 mt-4'><div class='bg-blue-500 h-2.5 rounded-full' style='width:${pct}%'></div></div><p class='text-xs text-slate-500 mt-1'>${Math.round(pct)}% terisi</p>`;
  let mT = 0;
  B.forEach(bb => { if (!sah(bb)) return; if (tb(bb).y == yt) mT += bb.j; });
  const kT = E.filter(x => x.y == yt).reduce((a, x) => a + x.j, 0), bT = mT - kT;
  $('thn').innerHTML =
    `<div class='grid grid-cols-3 gap-3 text-center'><div><p class='text-xs text-slate-500'>Masuk ${yt}</p><b class='text-green-600'>${rp(mT)}</b></div><div><p class='text-xs text-slate-500'>Pengeluaran ${yt}</p><b class='text-purple-600'>${rp(kT)}</b></div><div><p class='text-xs text-slate-500'>Sisa Bersih ${yt}</p><b class='text-blue-600'>${rp(bT)}</b></div></div>`;
  const now = new Date();
  let h = '';
  for (let mm = 1; mm <= 12; mm++) {
    let mM = 0;
    B.forEach(bb => {
      if (!sah(bb)) return;
      const t = tb(bb);
      if (t.y == yt && t.m == mm) mM += bb.j;
    });
    const mK = E.filter(x => x.y == yt && x.b == mm).reduce((a, x) => a + x.j, 0);
    const ini = mm == now.getMonth() + 1 && yt == now.getFullYear();
    h += `<div class='card ${ini ? 'ring-2 ring-green-500' : ''}'><div class='flex justify-between items-center'><b>${BLN[mm]} ${yt}</b>${ini ? `<span class='text-[10px] font-bold bg-green-600 text-white px-2 py-0.5 rounded-full'>BULAN INI</span>` : ''}</div><p class='text-sm mt-2 text-slate-600'>Masuk: <b class='text-green-600'>${rp(mM)}</b><br>Keluar: <b class='text-purple-600'>${rp(mK)}</b><br>Bersih: <b class='text-blue-600'>${rp(mM - mK)}</b></p></div>`;
  }
  $('bln').innerHTML = grafikTahun(yt);
  rPerKos(b, y);
  rKosong();
}

/* ===== GRAFIK PER TAHUN ===== */
function grafikTahun(yt) {
  const now = new Date();
  const data = [];
  for (let mm = 1; mm <= 12; mm++) {
    let masuk = 0;
    B.forEach(bb => { if (sah(bb) && tb(bb).y == yt && tb(bb).m == mm) masuk += bb.j; });
    const keluar = E.filter(x => x.y == yt && x.b == mm).reduce((a, x) => a + x.j, 0);
    data.push({ m: mm, masuk: masuk, keluar: keluar, ini: mm == now.getMonth() + 1 && yt == now.getFullYear() });
  }
  const totMasuk = data.reduce((a, d) => a + d.masuk, 0);
  const totKeluar = data.reduce((a, d) => a + d.keluar, 0);
  const maks = Math.max(1, ...data.map(d => Math.max(d.masuk, d.keluar)));
  const tinggi = 160;
  const batang = data.map(d => {
    const hM = Math.round((d.masuk / maks) * tinggi);
    const hK = Math.round((d.keluar / maks) * tinggi);
    return `<div class='flex flex-col items-center gap-1 min-w-0 ${d.ini ? 'bg-green-50 rounded-xl px-1' : ''}' title='${BLN[d.m]}: masuk ${rp(d.masuk)}, keluar ${rp(d.keluar)}'>` +
      `<div class='flex items-end gap-0.5 h-40'>` +
      `<div class='w-2.5 sm:w-3 rounded-t bg-green-500' style='height:${hM}px'></div>` +
      `<div class='w-2.5 sm:w-3 rounded-t bg-purple-500' style='height:${hK}px'></div>` +
      `</div>` +
      `<span class='text-[10px] font-semibold ${d.ini ? 'text-green-700' : 'text-slate-500'}'>${BLN[d.m].slice(0, 3)}</span>` +
      `</div>`;
  }).join('');
  return `<div class='col-span-full card'>` +
    `<div class='flex flex-wrap justify-between gap-3'>` +
    `<div><p class='text-xs text-slate-500'>Masuk ${yt}</p><b class='text-green-600 text-lg'>${rp(totMasuk)}</b></div>` +
    `<div><p class='text-xs text-slate-500'>Pengeluaran ${yt}</p><b class='text-purple-600 text-lg'>${rp(totKeluar)}</b></div>` +
    `<div><p class='text-xs text-slate-500'>Sisa Bersih ${yt}</p><b class='text-blue-600 text-lg'>${rp(totMasuk - totKeluar)}</b></div>` +
    `</div>` +
    `<div class='flex items-center gap-4 text-xs text-slate-500 mt-3'><span class='inline-flex items-center gap-1'><i class='w-2.5 h-2.5 rounded bg-green-500 inline-block'></i>Uang masuk</span><span class='inline-flex items-center gap-1'><i class='w-2.5 h-2.5 rounded bg-purple-500 inline-block'></i>Pengeluaran</span></div>` +
    `<div class='grid grid-cols-12 gap-1 sm:gap-2 mt-4 items-end'>${batang}</div>` +
    `</div>`;
}

/* ===== RINGKASAN PER KOS ===== */
function rPerKos(b, y) {
  const el = $('perkos');
  if (!el) return;
  const kosK = k => k.kos || 'Bina Asri';
  const daftar = ['Bina Asri', 'Bina Lestari'];
  K.forEach(k => { if (daftar.indexOf(kosK(k)) < 0) daftar.push(kosK(k)); });
  const kosDari = n => {
    const p = ada(n);
    if (!p) return '';
    if (p.kos) return p.kos;
    const k = K.find(x => x.nm == p.km);
    return k ? kosK(k) : '';
  };
  const umum = E.filter(x => x.b == b && x.y == y && daftar.indexOf(x.kos) < 0).reduce((a, x) => a + x.j, 0);
  el.innerHTML = daftar.map(ks => {
    const kamar = K.filter(k => kosK(k) == ks);
    const terisi = kamar.filter(k => P.some(p => p.st == 'Aktif' && p.km == k.nm && (!p.kos || p.kos == ks))).length;
    let masuk = 0;
    B.forEach(bb => {
      if (!sah(bb)) return;
      const t = tb(bb);
      if (t.m == b && t.y == y && kosDari(bb.n) == ks) masuk += bb.j;
    });
    const sisa = G.filter(g => g.s == 'K' && ada(g.n) && kosDari(g.n) == ks).reduce((a, g) => a + (g.j - g.u), 0);
    const keluar = E.filter(x => x.b == b && x.y == y && x.kos == ks).reduce((a, x) => a + x.j, 0);
    const pct = kamar.length ? Math.round((terisi / kamar.length) * 100) : 0;
    return `<div class='card'><div class='flex items-start justify-between gap-2'><h3 class='font-bold'>${esc(ks)}</h3><span class='text-xs font-semibold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full'>${terisi}/${kamar.length} terisi</span></div><div class='grid grid-cols-2 gap-3 mt-3'><div><p class='text-xs text-slate-500'>Uang masuk ${BLN[b]}</p><b class='text-green-600'>${rp(masuk)}</b></div><div><p class='text-xs text-slate-500'>Sisa tagihan</p><b class='text-red-600'>${rp(sisa)}</b></div><div><p class='text-xs text-slate-500'>Pengeluaran ${BLN[b]}</p><b class='text-purple-600'>${rp(keluar)}</b></div><div><p class='text-xs text-slate-500'>Sisa bersih</p><b class='text-blue-600'>${rp(masuk - keluar)}</b></div></div><div class='bg-slate-100 rounded-full h-2 mt-3'><div class='bg-blue-500 h-2 rounded-full' style='width:${pct}%'></div></div><p class='text-xs text-slate-500 mt-1'>${pct}% terisi &bull; ${kamar.length - terisi} kosong</p></div>`;
  }).join('') + (umum ? `<div class='card sm:col-span-2 text-sm'>Pengeluaran umum (kedua kos) ${BLN[b]}: <b class='text-purple-600'>${rp(umum)}</b></div>` : '');
}

/* ===== KAMAR KOSONG ===== */
function rKosong() {
  const el = $('kosong');
  if (!el) return;
  if (!K.length) { el.innerHTML = ''; return; }
  const kos = K.filter(k => !P.some(p => p.km == k.nm && p.st == 'Aktif' && (!p.kos || p.kos == (k.kos || 'Bina Asri'))));
  el.innerHTML =
    `<div class='flex items-center justify-between'><h3 class='font-bold'>Kamar Kosong</h3>` +
    `<span class='text-sm font-semibold ${kos.length ? 'text-slate-600' : 'text-green-600'}'>${kos.length} kamar</span></div>` +
    (kos.length
      ? `<div class='grid grid-cols-3 sm:grid-cols-4 gap-2 mt-3'>` +
        kos.map(k => `<button onclick='detailKamar(${K.indexOf(k)})' class='btn bg-slate-100 text-slate-700'>Kamar ${esc(k.nm)}<span class='block text-[10px] font-normal text-slate-500'>${esc(k.kos || 'Bina Asri')}</span></button>`).join('') +
        `</div>`
      : `<p class='text-sm text-slate-500 mt-2'>Semua kamar terisi.</p>`);
}

function detailKamar(i) {
  const k = K[i];
  if (!k) return;
  const ks = k.kos || 'Bina Asri';
  const aktif = P.filter(p => p.km == k.nm && p.st == 'Aktif' && (!p.kos || p.kos == ks));
  const lalu = P.filter(p => p.km == k.nm && p.st == 'Keluar' && (!p.kos || p.kos == ks));
  const daftarAktif = aktif.length
    ? aktif.map(p => `<li class='text-sm'>${esc(p.n)} &bull; mulai ${fTgl(p.mulai)}</li>`).join('')
    : `<li class='text-sm text-slate-400'>Tidak ada penyewa aktif.</li>`;
  const daftarLalu = lalu.length
    ? lalu.map(p => `<li class='text-sm'>${esc(p.n)} &bull; ${fTgl(p.mulai)} s/d ${fTgl(p.tglKeluar)}</li>`).join('')
    : `<li class='text-sm text-slate-400'>Belum ada riwayat penyewa.</li>`;
  modal(
    `<h3 class='font-bold text-lg'>Kamar ${esc(k.nm)}</h3>` +
    `<p class='text-sm text-slate-600 mt-1'>Harga per bulan: <b>${rp(k.h)}</b></p>` +
    `<span class='inline-block mt-3 text-[11px] font-bold px-2 py-0.5 rounded-full ${aktif.length ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}'>${aktif.length ? 'TERISI' : 'KOSONG'}</span>` +
    `<h4 class='font-bold mt-4 text-sm'>Penyewa aktif</h4><ul class='list-disc ml-5'>${daftarAktif}</ul>` +
    `<h4 class='font-bold mt-4 text-sm'>Riwayat penyewa</h4><ul class='list-disc ml-5'>${daftarLalu}</ul>` +
    `<div class='flex gap-2 mt-5'>` +
    `<button onclick='tutup()' class='btn flex-1 bg-slate-100'>Tutup</button>` +
    `<button onclick="tutup();T('p');$('pk').value='${esc((k.kos || 'Bina Asri') + '|' + k.nm)}'" class='btn flex-1 bg-green-600 text-white'>+ Tambah penyewa</button>` +
    `</div>`
  );
}
