/* ===== AKUN (menu akun, ganti password, ubah nama kos) ===== */
function bukaAkun() {
  modal(`<div class='flex items-center gap-3'><div class='w-11 h-11 rounded-full bg-green-100 text-green-700 flex items-center justify-center'>${ic('user')}</div><div><b>${esc(USER)}</b><p class='text-xs text-slate-500'>Login aktif</p></div></div><button onclick='editInfo()' class='btn w-full bg-slate-100 mt-4'>Ubah nama kos</button><h4 class='font-bold mt-5'>Ganti password</h4><label class='lbl'>Password lama</label><input id='pw0' type='password' class='inp' autocomplete='current-password'><label class='lbl'>Password baru (minimal 6 karakter)</label><input id='pw1' type='password' class='inp' autocomplete='new-password'><label class='lbl'>Ulangi password baru</label><input id='pw2' type='password' class='inp' autocomplete='new-password'><button onclick='gantiPw()' class='btn w-full bg-green-600 text-white mt-3'>Simpan password</button><button onclick='logout()' class='btn w-full bg-red-50 text-red-600 mt-3'>Keluar akun</button><button onclick='tutup()' class='btn w-full text-slate-500 mt-1'>Tutup</button>`);
}

async function gantiPw() {
  const a = $('pw0').value, b = $('pw1').value, c = $('pw2').value;
  if (!a || !b) return toast('Isi password lama dan baru', true);
  if (b.length < 6) return toast('Password baru minimal 6 karakter', true);
  if (b !== c) return toast('Ulangi password tidak sama', true);
  try {
    const r = await api({ action: 'gantiPassword', token: TOKEN, lama: a, baru: b });
    if (r.auth === false) { keluarLogin('Sesi habis, silakan login lagi.'); return; }
    if (!r.ok) return toast(r.error || 'Gagal ganti password', true);
    tutup();
    toast('Password diganti');
  } catch (e) {
    toast('Gagal: ' + e.message, true);
  }
}

function editInfo() {
  modal(`<h3 class='font-bold text-lg'>Ubah Nama Kos</h3><label class='lbl'>Nama kos</label><input id='eNama' class='inp' value='${esc(INFO.nama)}'><label class='lbl'>Kota</label><input id='eKota' class='inp' value='${esc(INFO.kota)}'><label class='lbl'>Nama pemilik</label><input id='ePemilik' class='inp' value='${esc(INFO.pemilik)}'><div class='flex gap-2 mt-4'><button onclick='tutup()' class='btn flex-1 bg-slate-100'>Batal</button><button onclick='simpanInfo()' class='btn flex-1 bg-green-600 text-white'>Simpan</button></div>`);
}

function simpanInfo() {
  const n = $('eNama').value.trim(), k = $('eKota').value.trim(), p = $('ePemilik').value.trim();
  if (!n) return toast('Isi nama kos', true);
  INFO = { nama: n, kota: k || 'Denpasar', pemilik: p || 'Bang Anye' };
  tutup();
  commit();
  toast('Nama kos diganti');
}
