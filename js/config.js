/* ===== PENGATURAN ===== */
// Tempel URL web app Apps Script (berakhiran /exec) di sini:
const API_URL = 'https://script.google.com/macros/s/AKfycbz33q6psu0j8oZKs8w4mY2Fho2cs06D6TmADNTYq4ECYhHvyeM1EIgg_MdxgagFC6FC/exec';

const BLN = ['', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

// Menu navigasi: [kode halaman, label, nama ikon]
const NAV = [
  ['h', 'Beranda', 'home'],
  ['k', 'Kamar', 'bed'],
  ['p', 'Penyewa', 'user'],
  ['t', 'Tagihan', 'receipt'],
  ['u', 'Keluar', 'wallet']
];

// Daftar halaman, urutan = urutan menu. Isi tiap halaman ada di js/page-*.js
const MENU = ['h', 'k', 'p', 't', 'u'];
