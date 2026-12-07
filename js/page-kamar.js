/* ===== HALAMAN: DATA KAMAR (kode 'k') ===== */
PAGES.k = {
  html: `
    <h2 class="text-xl lg:text-2xl font-black">Data Kamar</h2>
    <div class="grid lg:grid-cols-3 gap-4 mt-4 items-start">
      <div class="card lg:sticky lg:top-6">
        <b>Tambah kamar</b>
        <label class="lbl">No kamar - contoh: 1</label><input id="n1" class="inp" placeholder="1" />
        <label class="lbl">Kos</label><select id="nk" class="inp"><option value="Bina Asri">Bina Asri</option><option value="Bina Lestari">Bina Lestari</option></select>
        <label class="lbl">Harga per bulan - contoh: 1535000</label><input id="n2" type="number" class="inp" placeholder="1535000" />
        <label class="lbl">Fasilitas - pisahkan dengan koma</label><textarea id="nf" class="inp" rows="2" placeholder="Kasur, Lemari, AC, WiFi, Kamar mandi dalam"></textarea>
        <button onclick="TK()" class="btn w-full bg-green-600 text-white mt-4">+ Tambah Kamar</button>
      </div>
      <div id="lk" class="lg:col-span-2 grid sm:grid-cols-2 gap-3"></div>
    </div>
  `,
  render: rKamar
};

function rKamar() {
  const lk = $('lk');
  if (!K.length) {
    lk.innerHTML = `<div class='card text-center text-sm text-slate-500 sm:col-span-2'>Belum ada kamar.</div>`;
  } else {
    lk.innerHTML = K.map((k, i) => {
      const isi = P.filter(p => p.km == k.nm && p.st == 'Aktif').map(p => p.n);
      return `<div class='card'><div class='flex items-start justify-between gap-2'><div><p class='text-xs text-slate-500'>Kamar${k.kos ? ' &bull; ' + esc(k.kos) : ''}</p><b class='text-2xl'>${esc(k.nm)}</b></div><span class='text-xs font-semibold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full'>${rp(k.h)}/bln</span></div><p class='text-sm mt-2'><span class='inline-block text-[11px] font-bold px-2 py-0.5 rounded-full ${isi.length ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}'>${isi.length ? 'TERISI' : 'KOSONG'}</span> ${esc(isi.join(', '))}</p><div class='flex gap-2 mt-3'><button onclick='editKamar(${i})' class='btn flex-1 bg-amber-100 text-amber-800'>Edit</button><button onclick='hapusKamar(${i})' class='btn flex-1 bg-red-50 text-red-600'>Hapus</button></div></div>`;
    }).join('');
  }
  // Pilihan kamar di form penyewa ikut diperbarui di sini
  const pk = $('pk'), lama = pk.value;
  pk.innerHTML = K.length
    ? K.map(k => `<option value='${esc((k.kos || 'Bina Asri') + '|' + k.nm)}'>${esc(k.kos || 'Bina Asri')} - Kamar ${esc(k.nm)} - ${rp(k.h)}</option>`).join('')
    : `<option value=''>Belum ada kamar</option>`;
  if (lama && K.find(k => (k.kos || 'Bina Asri') + '|' + k.nm == lama)) pk.value = lama;
}

function TK() {
  const a = $('n1').value.trim(), h = +$('n2').value || 0, kos = $('nk').value, fasilitas = $('nf').value.trim();
  if (!a || !h) return toast('Isi No dan Harga', true);
  if (K.find(k => k.nm == a && (k.kos || '') == kos)) return toast('Kamar ' + a + ' di ' + kos + ' sudah ada', true);
  K.push({ nm: a, h: h, kos: kos, fasilitas: fasilitas });
  $('n1').value = '';
  $('n2').value = '';
  $('nf').value = '';
  commit();
  toast('Kamar ' + a + ' tersimpan');
}

function editKamar(i) {
  eid = i;
  const k = K[i];
  const pilihKos = ['Bina Asri', 'Bina Lestari'].map(o => `<option value='${o}' ${(k.kos || 'Bina Asri') == o ? 'selected' : ''}>${o}</option>`).join('');
  modal(`<h3 class='font-bold text-lg'>Edit Kamar</h3><label class='lbl'>No kamar</label><input id='e1' class='inp' value='${esc(k.nm)}'><label class='lbl'>Kos</label><select id='e4' class='inp'>${pilihKos}</select><label class='lbl'>Harga per bulan</label><input id='e3' type='number' class='inp' value='${k.h}'><label class='lbl'>Fasilitas - pisahkan dengan koma</label><textarea id='e5' class='inp' rows='2'>${esc(k.fasilitas || '')}</textarea><div class='flex gap-2 mt-4'><button onclick='tutup()' class='btn flex-1 bg-slate-100'>Batal</button><button onclick='SE()' class='btn flex-1 bg-green-600 text-white'>Simpan</button></div>`);
}

function SE() {
  const a = $('e1').value.trim(), h = +$('e3').value || 0, kos = $('e4').value, fasilitas = $('e5').value.trim();
  if (!a || !h) return toast('Isi No dan Harga', true);
  const lama = K[eid].nm, kosLama = K[eid].kos || 'Bina Asri';
  const namaP = P.filter(p => p.km == lama && (!p.kos || p.kos == kosLama)).map(p => p.n);
  if (K.find((k, i) => i != eid && k.nm == a && (k.kos || '') == kos)) return toast('Kamar ' + a + ' di ' + kos + ' sudah ada', true);
  K[eid] = { nm: a, h: h, kos: kos, fasilitas: fasilitas };
  P.forEach(p => { if (namaP.indexOf(p.n) >= 0) { p.km = a; p.kos = kos; } });
  G.forEach(g => { if (g.km == lama && namaP.indexOf(g.n) >= 0) g.km = a; });
  tutup();
  commit();
  toast('Kamar diperbarui');
}

async function hapusKamar(i) {
  const k = K[i];
  if (!k) return;
  if (!(await konfirmasi('Hapus Kamar ' + k.nm + '? Penyewa di kamar ini ikut terhapus dari daftar.', 'Hapus', true))) return;
  P = P.filter(p => !(p.km == k.nm && (!p.kos || p.kos == (k.kos || 'Bina Asri'))));
  K.splice(i, 1);
  commit();
}
