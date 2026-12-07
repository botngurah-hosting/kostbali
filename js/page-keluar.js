/* ===== HALAMAN: PENGELUARAN (kode 'u') ===== */
PAGES.u = {
  html: `
    <h2 class="text-xl lg:text-2xl font-black">Pengeluaran</h2>
    <div class="grid lg:grid-cols-3 gap-4 mt-4 items-start">
      <div class="card lg:sticky lg:top-6">
        <b>Tambah pengeluaran</b>
        <label class="lbl">Pengeluaran apa? - Listrik, Air, dll</label><input id="eu_n" class="inp" placeholder="Listrik" />
        <label class="lbl">Untuk kos mana?</label><select id="eu_k" class="inp"><option value="Bina Asri">Bina Asri</option><option value="Bina Lestari">Bina Lestari</option><option value="Umum">Umum (kedua kos)</option></select>
        <label class="lbl">Berapa rupiah?</label><input id="eu_j" type="number" class="inp" placeholder="200000" />
        <label class="lbl">Tanggal</label><input id="eu_t" type="date" class="inp" />
        <button onclick="TE()" class="btn w-full bg-purple-600 text-white mt-4">+ Tambah Pengeluaran</button>
      </div>
      <div id="lu" class="lg:col-span-2 grid sm:grid-cols-2 gap-3"></div>
    </div>
  `,
  render: rKeluar
};

function rKeluar() {
  const lu = $('lu');
  const l = E.map((x, i) => ({ x: x, i: i })).sort((a, b) => String(b.x.tgl || '').localeCompare(String(a.x.tgl || '')));
  if (!l.length) {
    lu.innerHTML = `<div class='card text-center text-sm text-slate-500 sm:col-span-2'>Belum ada pengeluaran.</div>`;
    return;
  }
  lu.innerHTML = l.map(o => `<div class='card'><div class='flex justify-between items-start gap-2'><div class='min-w-0'><b class='truncate block'>${esc(o.x.n)}</b><span class='text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full'>${esc(o.x.kos || 'Umum')}</span></div><span class='text-xs font-semibold bg-purple-50 text-purple-700 px-2 py-1 rounded-full'>${fTgl(o.x.tgl)}</span></div><p class='text-sm mt-2'><b class='text-purple-600'>${rp(o.x.j)}</b> &bull; ${BLN[o.x.b]} ${o.x.y}</p><button onclick='hapusPengeluaran(${o.i})' class='btn w-full bg-red-50 text-red-600 mt-2'>Hapus</button></div>`).join('');
}

function TE() {
  const n = $('eu_n').value.trim(), j = +$('eu_j').value || 0, tgl = $('eu_t').value;
  if (!n) return toast('Isi pengeluaran apa dulu', true);
  if (!j) return toast('Isi berapa rupiah', true);
  if (!tgl) return toast('Isi tanggalnya', true);
  const p = tgl.split('-');
  E.push({ n: n, j: j, b: +p[1], y: +p[0], tgl: tgl, kos: $('eu_k').value });
  $('eu_n').value = '';
  $('eu_j').value = '';
  $('eu_t').value = hariIni();
  commit();
  toast('Pengeluaran ' + n + ' tersimpan');
}

async function hapusPengeluaran(i) {
  const x = E[i];
  if (!x) return;
  if (!(await konfirmasi('Hapus pengeluaran ' + x.n + ' ' + rp(x.j) + '?', 'Hapus', true))) return;
  E.splice(i, 1);
  commit();
}
