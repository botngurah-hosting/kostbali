/* ===== TAMPILAN PUBLIK: KAMAR PER KOS (tanpa login) ===== */

const DAFTAR_KOS = ['Bina Asri', 'Bina Lestari'];
let SEMUA_DATA = [];     // semua kamar (kosong & terisi), dari server
let WA_DATA = {};        // nomor WA per kos
let NAMA_KOS = 'Kos';    // judul dari server
let PILIH_KOS = DAFTAR_KOS[0]; // kos yang sedang ditampilkan

// Ambil data kamar dari server. Tidak memerlukan token.
async function ambilKosong() {
  const r = await api({ action: 'kamarKosong' });
  if (!r.ok) throw new Error(r.error || 'Gagal memuat data kamar');
  return r;
}

// Bentuk tautan WhatsApp dengan pesan otomatis untuk satu kamar.
function linkWA(nomor, kos, kamar, harga) {
  let n = String(nomor || '').replace(/\D/g, '');
  if (n.startsWith('0')) n = '62' + n.slice(1);
  const pesan = 'Halo, saya tertarik dengan Kamar ' + kamar + ' di ' + kos + ' (' + rp(harga) + '/bulan). Apakah masih tersedia?';
  return 'https://wa.me/' + n + '?text=' + encodeURIComponent(pesan);
}

// Pecah teks fasilitas (dipisah koma) menjadi daftar.
function daftarFasilitas(teks) {
  const f = String(teks || '').split(',').map(s => s.trim()).filter(Boolean);
  if (!f.length) return `<p class='text-sm text-slate-400'>Belum ada data fasilitas.</p>`;
  return `<ul class='list-disc ml-5 text-sm space-y-1'>${f.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
}

// Buka modal detail untuk satu kamar.
function detailKamar(i) {
  const k = SEMUA_DATA[i];
  if (!k) return;
  const nomorWA = WA_DATA[k.kos] || '';
  const status = k.terisi
    ? `<span class='inline-block mt-3 text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700'>TERISI</span>`
    : `<span class='inline-block mt-3 text-[11px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700'>KOSONG</span>`;
  const tombol = (!k.terisi && nomorWA)
    ? `<a href='${linkWA(nomorWA, k.kos, k.nm, k.h)}' target='_blank' rel='noopener' class='btn w-full bg-green-600 text-white text-center mt-5 block'>Tanya via WhatsApp</a>`
    : '';
  modal(
    `<p class='text-xs text-slate-500'>${esc(k.kos)}</p>` +
    `<h3 class='font-bold text-2xl'>Kamar ${esc(k.nm)}</h3>` +
    status +
    `<p class='text-sm mt-2'><b class='${k.terisi ? 'text-blue-600' : 'text-green-600'}'>${rp(k.h)}</b>/bulan</p>` +
    `<h4 class='font-bold mt-5 text-sm'>Fasilitas</h4>` +
    daftarFasilitas(k.fasilitas) +
    tombol +
    `<button onclick='tutup()' class='btn w-full bg-slate-100 mt-3'>Tutup</button>`
  );
}

// Pilih kos dari navbar, lalu gambar ulang.
function pilihKos(nama) {
  PILIH_KOS = nama;
  gambarPublik();
}

// Navbar pilihan kos: satu tombol per kos.
function navKos() {
  return `<nav class='flex flex-wrap justify-center gap-2 mt-5'>` +
    DAFTAR_KOS.map(n => {
      const aktif = PILIH_KOS === n;
      return `<button onclick="pilihKos('${esc(n)}')" class='btn ${aktif ? 'bg-green-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}'>${esc(n)}</button>`;
    }).join('') +
    `</nav>`;
}

// Gambar kartu kamar untuk kos yang dipilih. Hijau = kosong, biru = terisi.
function bagianKos(kos) {
  const kamar = SEMUA_DATA.filter(k => k.kos == kos);
  const kosong = kamar.filter(k => !k.terisi).length;
  const isi = kamar.length
    ? `<div class='grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-3 justify-items-center'>` + kamar.map(k => {
        const i = SEMUA_DATA.indexOf(k);
        const warna = k.terisi ? 'border-l-blue-500' : 'border-l-green-500';
        const teks = k.terisi ? 'text-blue-600' : 'text-green-600';
        const label = k.terisi ? 'Terisi' : 'Kosong';
        return `<button onclick='detailKamar(${i})' class='card w-64 text-left border-l-4 ${warna} hover:shadow-md transition'>` +
          `<div class='flex items-center justify-between'><p class='text-xs text-slate-500'>Kamar</p><span class='text-[11px] font-bold ${teks}'>${label}</span></div>` +
          `<b class='text-3xl'>${esc(k.nm)}</b>` +
          `<p class='text-sm mt-2'><b class='${teks}'>${rp(k.h)}</b>/bulan</p>` +
          `<p class='text-xs text-slate-400 mt-2'>Klik untuk detail &rarr;</p></button>`;
      }).join('') + `</div>`
    : `<div class='card text-center text-sm text-slate-500 mt-3'>Belum ada data kamar.</div>`;
  return `<section class='mt-8 text-center'><h2 class='text-lg font-bold'>${esc(kos)} <span class='text-sm font-normal text-slate-500'>(${kosong} kamar kosong)</span></h2><div class='mx-auto'>${isi}</div></section>`;
}

// Gambar ulang judul, navbar, dan kamar untuk kos yang dipilih.
function gambarPublik() {
  const el = $('publik');
  if (!el) return;
  const judul = `<div class='text-center'><h1 class='text-2xl lg:text-3xl font-black'>${esc(NAMA_KOS)}</h1><p class='text-sm text-slate-500'>Kamar yang tersedia saat ini</p></div>`;
  el.innerHTML = judul + navKos() + bagianKos(PILIH_KOS);
}

// Terima data dari server dan gambar.
function rPublik(data) {
  SEMUA_DATA = data.semua || [];
  WA_DATA = data.wa || {};
  NAMA_KOS = data.nama || 'Kos';
  SEMUA_DATA.forEach(k => { if (k.kos && !DAFTAR_KOS.includes(k.kos)) DAFTAR_KOS.push(k.kos); });
  gambarPublik();
}

// Dari form login, kembali ke daftar kamar
function kembaliPublik() {
  $('login').classList.add('hidden');
  $('publik').classList.remove('hidden');
  muatPublik();
}

// Muat tampilan publik. Dipanggil saat belum login.
async function muatPublik() {
  try {
    const data = await ambilKosong();
    rPublik(data);
  } catch (e) {
    const el = $('publik');
    if (el) el.innerHTML = `<div class='card text-sm text-red-700 bg-red-50 mt-4'>Gagal memuat: ${esc(e.message)}</div>`;
  }
}
