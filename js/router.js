/* ===== NAVIGASI & MULAI APLIKASI ===== */

// Gambar menu bawah dan sidebar dari NAV di config.js
function navRender() {
  const mk = side => NAV.map(n =>
    `<button data-n='${n[0]}' class='nv ${side ? 'flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50' : 'flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold'}'>${ic(n[2])}<span>${n[1]}</span></button>`
  ).join('');
  $('navS').innerHTML = mk(true);
  $('navB').innerHTML = mk(false);
}

// Pindah halaman
function T(x) {
  VIEW = x;
  document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
  $('v-' + x).classList.remove('hidden');
  document.querySelectorAll('.nv').forEach(b => {
    const on = b.dataset.n == x;
    b.classList.toggle('text-green-700', on);
    b.classList.toggle('bg-green-50', on);
    b.classList.toggle('text-slate-500', !on);
  });
  window.scrollTo(0, 0);
}

// Pasang setiap halaman dari PAGES ke dalam kerangka index.html
function pasangHalaman() {
  const wadah = $('halaman');
  MENU.forEach(k => {
    const s = document.createElement('section');
    s.id = 'v-' + k;
    s.className = 'view hidden';
    s.innerHTML = PAGES[k].html;
    wadah.appendChild(s);
  });
}

// Isi pilihan bulan & tahun, lalu tanggal default
function isiPilihan() {
  const th = new Date().getFullYear();
  $('pb').innerHTML = BLN.slice(1).map((n, i) => `<option value='${i + 1}'>${n}</option>`).join('');
  let yo = '';
  for (let y = th - 3; y <= th + 4; y++) yo += `<option value='${y}'>${y}</option>`;
  $('pt').innerHTML = yo;
  $('ptTahun').innerHTML = yo;
  $('pb').value = new Date().getMonth() + 1;
  $('pt').value = th;
  $('ptTahun').value = th;
  $('eu_t').value = hariIni();
  $('pm').value = hariIni();
}

function init() {
  pasangHalaman();
  isiPilihan();
  navRender();
  $('logoL').innerHTML = ic('home', 'w-8 h-8');
  $('logoS').innerHTML = ic('home', 'w-6 h-6');
  $('icAkunH').innerHTML = ic('user');
  $('icAkunS').innerHTML = ic('user', 'w-4 h-4');
  $('ikonLogin').innerHTML = ic('user', 'w-4 h-4');
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-n]');
    if (b && siap) T(b.dataset.n);
  });
  $('loginPass').addEventListener('keydown', e => { if (e.key === 'Enter') masuk(); });
  $('loginUser').addEventListener('keydown', e => { if (e.key === 'Enter') $('loginPass').focus(); });
  if (!API_URL) $('loginWarn').classList.remove('hidden');
  if (TOKEN && API_URL) {
    $('boot').classList.remove('hidden');
    mulai().catch(e => {
      $('boot').classList.add('hidden');
      $('login').classList.remove('hidden');
      showErr('Gagal memuat data: ' + e.message);
    });
  } else {
    // Belum login: tampilkan kamar kosong dulu, login lewat ikon kecil
    $('login').classList.add('hidden');
    $('publik').classList.remove('hidden');
    muatPublik();
  }
}

// Dari tampilan publik, ikon kecil membuka form login
function bukaLogin() {
  $('publik').classList.add('hidden');
  $('login').classList.remove('hidden');
}

init();
