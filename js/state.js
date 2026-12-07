/* ===== DATA BERSAMA & RENDER ===== */
// Setiap halaman mendaftar ke PAGES lewat js/page-*.js
const PAGES = {};

let K = [], P = [], G = [], B = [], E = [];
let INFO = { nama: 'Kos Bina Asri & Bina Lestari', kota: 'Denpasar', pemilik: 'Bang Anye' };
let TOKEN = localStorage.getItem('kos3_token') || '';
let USER = localStorage.getItem('kos3_user') || '';
let VIEW = 'h';
let FIL = 'K';        // filter tagihan: K = kredit, L = lunas
let eid = -1;         // indeks/ID item yang sedang diedit
let ktTmp = '';       // foto KTP saat edit penyewa

const ada = n => P.find(p => p.n == n);
const sah = bb => G.some(g => g.n == bb.n && g.b == bb.b && g.y == bb.y);

// Tanggal tagihan bulan b/tahun y muncul = tanggal mulai sewa penyewa (maks. hari terakhir bulan itu)
function tglMuncul(p, b, y) {
  const hr = +String(p.mulai || '').split('-')[2] || 1;
  return new Date(y, b - 1, Math.min(hr, new Date(y, b, 0).getDate()));
}

// Buat tagihan bulanan otomatis untuk penyewa aktif, mulai dari tanggal sewa tiap bulan
function buatTagihan() {
  const now = new Date(), cy = now.getFullYear(), cb = now.getMonth() + 1;
  let ch = false;
  P.forEach(p => {
    if (p.st == 'Keluar') return;
    const km = K.find(k => k.nm == p.km);
    if (!km) return;
    const m = String(p.mulai || '').split('-');
    let y = +m[0] || cy, b = +m[1] || cb;
    if (y < 2000) y = 2000;
    while (y < cy || (y == cy && b <= cb)) {
      if (tglMuncul(p, b, y) > now) break;
      if (!G.find(g => g.n == p.n && g.b == b && g.y == y)) {
        G.push({ id: newId(), n: p.n, km: p.km, b: b, y: y, j: km.h, u: 0, s: 'K', tglLunas: '' });
        ch = true;
      }
      b++;
      if (b > 12) { b = 1; y++; }
    }
  });
  return ch;
}

function rHead() {
  $('sNama').textContent = INFO.nama;
  $('sSub').textContent = INFO.kota + ' - ' + INFO.pemilik;
  $('hNama').textContent = INFO.nama;
  $('hSub').textContent = INFO.kota + ' - ' + INFO.pemilik;
  $('sUser').textContent = USER;
  document.title = INFO.nama;
}

// Gambar ulang semua halaman
function R() {
  const ch = buatTagihan();
  rHead();
  MENU.forEach(k => PAGES[k].render());
  if (ch) jadwalSimpan();
}

// Ubah data lalu simpan ke spreadsheet
function commit() {
  R();
  jadwalSimpan();
}
