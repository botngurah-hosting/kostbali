/* ===== HALAMAN: DATA PENYEWA (kode 'p') ===== */
PAGES.p = {
  html: `
    <h2 class="text-xl lg:text-2xl font-black">Data Penyewa</h2>
    <div class="grid lg:grid-cols-3 gap-4 mt-4 items-start">
      <div class="card lg:sticky lg:top-6">
        <b>Tambah penyewa</b>
        <label class="lbl">Pilih kamar</label><select id="pk" class="inp"></select>
        <label class="lbl">Nama penyewa</label><input id="pn" class="inp" placeholder="Prattiwi" />
        <label class="lbl">No HP (boleh kosong)</label><input id="ph" class="inp" placeholder="08xxxx" />
        <label class="lbl">Tanggal mulai menyewa</label><input id="pm" type="date" class="inp" />
        <label class="lbl">Foto KTP (boleh kosong)</label><input id="pf" type="file" accept="image/*" class="inp" />
        <button onclick="TP()" class="btn w-full bg-green-600 text-white mt-4">+ Tambah Penyewa</button>
      </div>
      <div id="lp" class="lg:col-span-2 grid sm:grid-cols-2 gap-3"></div>
    </div>
  `,
  render: rPenyewa
};

function rPenyewa() {
  const lp = $('lp');
  if (!P.length) {
    lp.innerHTML = `<div class='card text-center text-sm text-slate-500 sm:col-span-2'>Belum ada penyewa.</div>`;
    return;
  }
  lp.innerHTML = P.map((p, i) => {
    const t = G.filter(g => g.n == p.n && g.s == 'K').reduce((a, g) => a + (g.j - g.u), 0);
    const badge = p.st == 'Keluar'
      ? `<span class='text-[11px] font-bold bg-slate-700 text-white px-2 py-0.5 rounded-full'>KELUAR</span>`
      : `<span class='text-[11px] font-bold bg-green-600 text-white px-2 py-0.5 rounded-full'>AKTIF</span>`;
    return `<div class='card'><div class='flex items-start justify-between gap-2'><b class='truncate'>${esc(p.n)}</b>${badge}</div><p class='text-xs text-slate-600 mt-1 leading-relaxed'>${p.kos ? esc(p.kos) + ' - ' : ''}Kamar ${esc(p.km)} &bull; HP: ${esc(p.hp || '-')}<br>Mulai: ${fTgl(p.mulai)}${p.tglKeluar ? '<br>Keluar: ' + esc(fTgl(p.tglKeluar)) : ''}<br>Sisa tagihan: <b class='text-red-600'>${rp(t)}</b></p><div class='flex flex-wrap gap-2 mt-3'>${p.kt ? `<button onclick='LK(${i})' class='btn bg-blue-50 text-blue-700 flex-1'>Lihat KTP</button>` : ''}<button onclick='editPenyewa(${i})' class='btn flex-1 bg-amber-100 text-amber-800'>Edit</button>${p.st == 'Aktif' ? `<button onclick='keluarPenyewa(${i})' class='btn flex-1 bg-slate-100'>Keluar</button>` : `<button onclick='masukLagi(${i})' class='btn flex-1 bg-green-600 text-white'>Masuk Lagi</button>`}<button onclick='hapusPenyewa(${i})' class='btn flex-1 bg-red-50 text-red-600'>Hapus</button></div></div>`;
  }).join('');
}

async function TP() {
  const kmv = $('pk').value, kos = kmv.split('|')[0], km = kmv.split('|').slice(1).join('|'), n = $('pn').value.trim(), hp = $('ph').value.trim(), mulai = $('pm').value;
  if (!km) return toast('Pilih kamar dulu', true);
  if (!n) return toast('Isi nama penyewa', true);
  if (ada(n)) return toast('Nama ' + n + ' sudah dipakai penyewa lain, bedakan namanya', true);
  if (!mulai) return toast('Isi tanggal mulai menyewa', true);
  let kt = '';
  const f = $('pf').files[0];
  if (f) {
    try { kt = await kompres(f); } catch (e) { return toast(e.message, true); }
  }
  P.push({ km: km, kos: kos, n: n, hp: hp, kt: kt, st: 'Aktif', mulai: mulai, tglKeluar: '' });
  $('pn').value = '';
  $('ph').value = '';
  $('pf').value = '';
  commit();
  toast('Penyewa ' + n + ' tersimpan');
}

function editPenyewa(i) {
  eid = i;
  const x = P[i];
  ktTmp = x.kt || '';
  const kx = x.kos || (K.find(k => k.nm == x.km) || {}).kos || 'Bina Asri';
  const opt = K.map(k => { const ks = k.kos || 'Bina Asri'; return `<option value='${esc(ks + '|' + k.nm)}' ${(ks == kx && k.nm == x.km) ? 'selected' : ''}>${esc(ks)} - Kamar ${esc(k.nm)}</option>`; }).join('');
  modal(`<h3 class='font-bold text-lg'>Edit Penyewa</h3><label class='lbl'>Kamar</label><select id='e0' class='inp'>${opt}</select><label class='lbl'>Nama</label><input id='e2' class='inp' value='${esc(x.n)}'><label class='lbl'>No HP</label><input id='e4' class='inp' value='${esc(x.hp || '')}'><label class='lbl'>Tanggal mulai</label><input id='e7' type='date' class='inp' value='${esc(x.mulai || '')}'><label class='lbl'>Status</label><select id='e6' class='inp'><option value='Aktif' ${x.st == 'Aktif' ? 'selected' : ''}>Aktif</option><option value='Keluar' ${x.st == 'Keluar' ? 'selected' : ''}>Keluar</option></select>${x.kt ? `<img src='${x.kt}' class='w-24 rounded-xl mt-3'>` : ''}<label class='lbl'>Ganti foto KTP (opsional)</label><input id='e5' type='file' accept='image/*' class='inp'><div class='flex gap-2 mt-4'><button onclick='tutup()' class='btn flex-1 bg-slate-100'>Batal</button><button onclick='SE2()' class='btn flex-1 bg-green-600 text-white'>Simpan</button></div>`);
}

async function SE2() {
  const kmv = $('e0').value, kos = kmv.split('|')[0], km = kmv.split('|').slice(1).join('|'), n = $('e2').value.trim(), hp = $('e4').value.trim(), st = $('e6').value, mulai = $('e7').value;
  if (!n) return toast('Isi nama', true);
  const lama = P[eid];
  const lamaKos = lama.kos || (K.find(k => k.nm == lama.km) || {}).kos || 'Bina Asri';
  if (n != lama.n && ada(n)) return toast('Nama ' + n + ' sudah dipakai penyewa lain', true);
  let kt = ktTmp;
  const f = $('e5').files[0];
  if (f) {
    try { kt = await kompres(f); } catch (e) { return toast(e.message, true); }
  }
  if (n != lama.n) {
    G.forEach(g => { if (g.n == lama.n) g.n = n; });
    B.forEach(b => { if (b.n == lama.n) b.n = n; });
  }
  if (km != lama.km || kos != lamaKos) {
    G.forEach(g => { if (g.n == n && g.s == 'K' && g.u == 0 && g.km == lama.km) g.km = km; });
  }
  P[eid] = { km: km, kos: kos, n: n, hp: hp, kt: kt, st: st, mulai: mulai, tglKeluar: st == 'Keluar' ? (lama.tglKeluar || hariIni()) : '' };
  tutup();
  commit();
  toast('Penyewa diperbarui');
}

async function keluarPenyewa(i) {
  const x = P[i];
  const sisa = G.filter(g => g.n == x.n && g.s == 'K').reduce((a, g) => a + (g.j - g.u), 0);
  if (!(await konfirmasi(x.n + ' keluar dari Kamar ' + x.km + '? Tagihan lama yang belum lunas (' + rp(sisa) + ') tetap bisa ditagih. Yang berhenti hanya tagihan bulan baru.', 'Keluar'))) return;
  P[i].st = 'Keluar';
  P[i].tglKeluar = hariIni();
  commit();
  toast(x.n + ' sudah keluar');
}

async function masukLagi(i) {
  if (!(await konfirmasi(P[i].n + ' masuk lagi? Tagihan jalan lagi mulai bulan ini.', 'Masuk Lagi'))) return;
  P[i].st = 'Aktif';
  P[i].tglKeluar = '';
  P[i].mulai = hariIni();
  commit();
  toast('Penyewa aktif lagi');
}

async function hapusPenyewa(i) {
  const p = P[i];
  if (!p) return;
  if (!(await konfirmasi('Hapus penyewa ' + p.n + '? Data tagihannya tetap tersimpan di spreadsheet tetapi tidak tampil lagi.', 'Hapus', true))) return;
  P.splice(i, 1);
  commit();
}

function LK(i) {
  modal(`<img src='${P[i].kt}' class='w-full rounded-2xl'><button onclick='tutup()' class='btn w-full bg-slate-100 mt-3'>Tutup</button>`);
}
