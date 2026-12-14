const menuToggle = document.getElementById('menuToggle');
const navbar = document.querySelector('.navbar');
const hero = document.querySelector('.hero');

menuToggle.addEventListener('click', () => {
  navbar.classList.toggle('active');
  if (navbar.classList.contains('active')) {
    hero.style.marginTop = '120px';
  } else {
    hero.style.marginTop = '80px';
  }
});



document.querySelector('.search-bar').addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    const query = e.target.value.toLowerCase(); // Get the input value and convert to lowercase
    const products = [
      { id: 'winter-jacket', name: 'winter jacket' },
      { id: 'winter Boots', name: 'winter Boots' },
      { id: 'Woolen Scarf', name: 'Woolen Scarf' },
    ];

    // Find the product that matches the query
    const product = products.find(p => p.name.includes(query));

    if (product) {
      // Scroll to the matched product and alert availability
      document.getElementById(product.id).scrollIntoView({ behavior: 'smooth' });
      alert(`The product "${product.name}" is available!`);
    } else {
      alert('Sorry, the product you searched for is not available.');
    }
  }
});



document.querySelectorAll('.buy-btn').forEach(button => {
  button.addEventListener('click', () => {
    alert('Product added to cart!');
  });
});


document.querySelectorAll('.feature').forEach(feature => {
  feature.addEventListener('mouseenter', () => {
    feature.style.transform = "translateY(-10px)";
  });
  feature.addEventListener('mouseleave', () => {
    feature.style.transform = "translateY(0)";
  });
});


document.querySelectorAll('.promotion').forEach(promotion => {
  promotion.addEventListener('mouseenter', () => {
    promotion.style.transform = "translateY(-10px)";
  });
  promotion.addEventListener('mouseleave', () => {
    promotion.style.transform = "translateY(0)";
  });
});


function submitMessage() {
  alert('Thank you for contacting us! We will get back to you soon.');
}
/* ============================================================
   script.js - Winter Shop
   Mencakup: function, selection (if/switch), looping, object,
   DOM, EventListener, jQuery, validasi form, LocalStorage.
   Aman dipakai di semua halaman (index, produk, keranjang, kontak).
   ============================================================ */

/* ---------- DATA: array berisi object ---------- */
const produk = [
  { id: 1, nama: "Paket Fitnes", kategori: "fitnes",  harga: 240000, diskon: 50, gambar: "img/paket fitnes.jpg" },
  { id: 2, nama: "Paket Yoga",   kategori: "yoga",    harga: 160000, diskon: 50, gambar: "img/set paket yoga.jpg" },
  { id: 3, nama: "Sit Up Set",   kategori: "fitnes",  harga: 60000,  diskon: 50, gambar: "img/sit up set.jpg" },
  { id: 4, nama: "Alat Lengkap", kategori: "fitnes",  harga: 200000, diskon: 0,  gambar: "img/alat lengkap.webp" },
  { id: 5, nama: "Sepatu Sport", kategori: "pakaian", harga: 350000, diskon: 0,  gambar: "img/sepatu sport.jpg" },
  { id: 6, nama: "Set Baju",     kategori: "pakaian", harga: 100000, diskon: 20, gambar: "img/set baju.jpg" }
];

const KEY_KERANJANG = "winterShopKeranjang";
const KEY_PESAN = "winterShopPesan";
const NAMA_KATEGORI = { fitnes: "Fitnes", yoga: "Yoga", pakaian: "Pakaian & Sepatu" };

/* ---------- FUNGSI BANTU ---------- */
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function hargaAkhir(p) {
  return p.harga * (100 - p.diskon) / 100;
}

function cariProduk(id) {
  return produk.find(function (p) { return p.id === id; });
}

function bacaStorage(kunci) {
  try {
    return JSON.parse(localStorage.getItem(kunci)) || [];
  } catch (e) {
    return [];
  }
}

function amankan(teks) {
  return teks.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function tampilToast(teks) {
  let toast = document.getElementById("wsToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "wsToast";
    toast.setAttribute("role", "status");
    toast.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);" +
      "background:#2e6a47;color:#fff;padding:12px 20px;border-radius:8px;z-index:3000;" +
      "transition:opacity .3s;font-family:Arial,sans-serif;pointer-events:none;opacity:0";
    document.body.appendChild(toast);
  }
  toast.textContent = teks;
  toast.style.opacity = "1";
  clearTimeout(tampilToast.timer);
  tampilToast.timer = setTimeout(function () { toast.style.opacity = "0"; }, 2300);
}

/* ---------- KERANJANG (LocalStorage) ---------- */
function ambilKeranjang() { return bacaStorage(KEY_KERANJANG); }

function simpanKeranjang(keranjang) {
  localStorage.setItem(KEY_KERANJANG, JSON.stringify(keranjang));
  perbaruiBadge();
}

function perbaruiBadge() {
  const badge = document.getElementById("cartBadge");
  if (!badge) return;
  let total = 0;
  for (const item of ambilKeranjang()) {
    total += item.qty;
  }
  badge.textContent = total;
}

function tambahKeKeranjang(id) {
  const p = cariProduk(id);
  if (!p) return;
  const keranjang = ambilKeranjang();
  const ada = keranjang.find(function (i) { return i.id === id; });
  if (ada) {
    ada.qty++;
  } else {
    keranjang.push({ id: id, qty: 1 });
  }
  simpanKeranjang(keranjang);
  tampilToast(p.nama + " ditambahkan ke keranjang");
  if (window.jQuery) { // jQuery: animasi badge
    $("#cartBadge").addClass("pop");
    setTimeout(function () { $("#cartBadge").removeClass("pop"); }, 300);
  }
}

function ubahJumlah(id, perubahan) {
  let keranjang = ambilKeranjang();
  for (const item of keranjang) {
    if (item.id === id) item.qty += perubahan;
  }
  keranjang = keranjang.filter(function (i) { return i.qty > 0; });
  simpanKeranjang(keranjang);
  renderKeranjang();
}

function hapusItem(id) {
  simpanKeranjang(ambilKeranjang().filter(function (i) { return i.id !== id; }));
  renderKeranjang();
}

function hitungTotal() {
  let total = 0;
  for (const item of ambilKeranjang()) {
    total += hargaAkhir(cariProduk(item.id)) * item.qty;
  }
  return total;
}

/* ---------- HALAMAN PRODUK ---------- */
function buatKartu(p) {
  const labelDiskon = p.diskon > 0 ? '<span class="ws-diskon">-' + p.diskon + '%</span>' : "";
  const hargaCoret = p.diskon > 0 ? "<del>" + formatRupiah(p.harga) + "</del>" : "";
  return '<article class="ws-card" data-nama="' + p.nama.toLowerCase() + '">' +
    labelDiskon +
    '<img src="' + p.gambar + '" alt="' + p.nama + '" loading="lazy">' +
    '<div class="ws-card-body">' +
    "<h3>" + p.nama + "</h3>" +
    '<span class="ws-kategori">' + NAMA_KATEGORI[p.kategori] + "</span>" +
    '<p class="ws-harga">' + formatRupiah(hargaAkhir(p)) + hargaCoret + "</p>" +
    '<button type="button" class="ws-btn" data-tambah="' + p.id + '">Tambah ke Keranjang</button>' +
    "</div></article>";
}

function urutkan(daftar, cara) {
  const salinan = daftar.slice();
  switch (cara) {
    case "murah": salinan.sort(function (a, b) { return hargaAkhir(a) - hargaAkhir(b); }); break;
    case "mahal": salinan.sort(function (a, b) { return hargaAkhir(b) - hargaAkhir(a); }); break;
    case "nama":  salinan.sort(function (a, b) { return a.nama.localeCompare(b.nama); }); break;
    default: break;
  }
  return salinan;
}

function tampilkanProduk() {
  const kategori = document.getElementById("kategori").value;
  const cara = document.getElementById("urut").value;
  let hasil = produk;
  if (kategori !== "semua") {
    hasil = produk.filter(function (p) { return p.kategori === kategori; });
  }
  let html = "";
  for (const p of urutkan(hasil, cara)) {
    html += buatKartu(p);
  }
  document.getElementById("daftarProduk").innerHTML = html;
  if (window.jQuery) $("#cari").trigger("input"); // terapkan lagi pencarian
}

function initProduk() {
  document.getElementById("kategori").addEventListener("change", tampilkanProduk);
  document.getElementById("urut").addEventListener("change", tampilkanProduk);

  // FITUR jQuery: pencarian produk secara langsung
  $("#cari").on("input", function () {
    const kata = $(this).val().toLowerCase().trim();
    let terlihat = 0;
    $("#daftarProduk .ws-card").each(function () {
      const cocok = $(this).data("nama").indexOf(kata) !== -1;
      $(this).toggle(cocok);
      if (cocok) terlihat++;
    });
    $("#kosong").prop("hidden", terlihat !== 0);
    $("#infoHasil").text("Menampilkan " + terlihat + " produk");
  });

  // Kata kunci dari kolom Search di header (produk.html?cari=...)
  const kataAwal = new URLSearchParams(window.location.search).get("cari");
  if (kataAwal) document.getElementById("cari").value = kataAwal;
  tampilkanProduk();
}

/* ---------- VALIDASI FORM ---------- */
function setError(inputId, errId, pesan) {
  document.getElementById(errId).textContent = pesan;
  document.getElementById(inputId).classList.toggle("invalid", pesan !== "");
  return pesan === "";
}

function emailValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

// Mengembalikan object berisi pesan error (string kosong = valid)
function cekKontak(nama, email, pesan) {
  const err = { nama: "", email: "", pesan: "" };
  if (nama.length < 3) err.nama = "Nama minimal 3 karakter.";
  if (email === "") err.email = "Email wajib diisi.";
  else if (!emailValid(email)) err.email = "Format email tidak valid.";
  if (pesan.length < 10) err.pesan = "Pesan minimal 10 karakter.";
  return err;
}

function simpanPesan(nama, email, isi) {
  const daftar = bacaStorage(KEY_PESAN);
  daftar.push({ nama: nama, email: email, isi: isi, waktu: new Date().toLocaleString("id-ID") });
  localStorage.setItem(KEY_PESAN, JSON.stringify(daftar));
}

function validasiCheckout() {
  const nama = document.getElementById("coNama").value.trim();
  const telp = document.getElementById("coTelp").value.trim();
  const alamat = document.getElementById("coAlamat").value.trim();
  const bayar = document.getElementById("coBayar").value;
  const hasil = [];
  hasil.push(setError("coNama", "errCoNama", nama.length < 3 ? "Nama minimal 3 karakter." : ""));
  hasil.push(setError("coTelp", "errCoTelp", /^08\d{8,11}$/.test(telp) ? "" : "Nomor HP harus diawali 08 dan 10-13 digit."));
  hasil.push(setError("coAlamat", "errCoAlamat", alamat.length < 10 ? "Alamat minimal 10 karakter." : ""));
  hasil.push(setError("coBayar", "errCoBayar", bayar === "" ? "Pilih metode pembayaran." : ""));
  return hasil.every(function (h) { return h; });
}

/* ---------- HALAMAN KERANJANG ---------- */
function renderKeranjang() {
  const wadah = document.getElementById("isiKeranjang");
  const keranjang = ambilKeranjang();
  if (keranjang.length === 0) {
    wadah.innerHTML = '<p class="ws-empty">Keranjang masih kosong. <a href="produk.html">Pilih produk</a> dulu.</p>';
  } else {
    let html = "";
    for (const item of keranjang) {
      const p = cariProduk(item.id);
      html += '<div class="ws-item">' +
        '<img src="' + p.gambar + '" alt="' + p.nama + '">' +
        "<div><h3>" + p.nama + "</h3><p>" + formatRupiah(hargaAkhir(p)) + "</p>" +
        '<div class="ws-qty">' +
        '<button type="button" data-kurang="' + p.id + '" aria-label="Kurangi jumlah">-</button>' +
        "<span>" + item.qty + "</span>" +
        '<button type="button" data-tambahqty="' + p.id + '" aria-label="Tambah jumlah">+</button></div>' +
        '<button type="button" class="ws-hapus" data-hapus="' + p.id + '">Hapus</button></div>' +
        '<p class="ws-subtotal">' + formatRupiah(hargaAkhir(p) * item.qty) + "</p></div>";
    }
    wadah.innerHTML = html;
  }
  document.getElementById("totalHarga").textContent = formatRupiah(hitungTotal());
}

function initKeranjang() {
  renderKeranjang();

  document.getElementById("isiKeranjang").addEventListener("click", function (e) {
    const d = e.target.dataset;
    if (d.kurang) ubahJumlah(Number(d.kurang), -1);
    else if (d.tambahqty) ubahJumlah(Number(d.tambahqty), 1);
    else if (d.hapus) hapusItem(Number(d.hapus));
  });

  document.getElementById("kosongkan").addEventListener("click", function () {
    simpanKeranjang([]);
    renderKeranjang();
  });

  document.getElementById("formCheckout").addEventListener("submit", function (e) {
    e.preventDefault();
    if (ambilKeranjang().length === 0) {
      tampilToast("Keranjang masih kosong");
      return;
    }
    if (!validasiCheckout()) return;
    const pesanan = {
      nama: document.getElementById("coNama").value.trim(),
      total: hitungTotal(),
      bayar: document.getElementById("coBayar").value
    };
    const sukses = document.getElementById("pesanSukses");
    sukses.textContent = "Terima kasih, " + pesanan.nama + "! Pesanan senilai " +
      formatRupiah(pesanan.total) + " (" + pesanan.bayar + ") berhasil dibuat.";
    sukses.hidden = false;
    simpanKeranjang([]);
    renderKeranjang();
    this.reset();
  });
}

/* ---------- HALAMAN KONTAK ---------- */
function renderRiwayat() {
  const daftar = bacaStorage(KEY_PESAN);
  const ul = document.getElementById("riwayatPesan");
  if (daftar.length === 0) {
    ul.innerHTML = "<li>Belum ada pesan.</li>";
    return;
  }
  let html = "";
  for (const m of daftar) {
    html += "<li><strong>" + amankan(m.nama) + "</strong> (" + m.waktu + ")<br>" + amankan(m.isi) + "</li>";
  }
  ul.innerHTML = html;
}

function initKontak() {
  renderRiwayat();
  document.getElementById("formKontak").addEventListener("submit", function (e) {
    e.preventDefault();
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("pesan").value.trim();
    const err = cekKontak(nama, email, pesan);
    const a = setError("nama", "errNama", err.nama);
    const b = setError("email", "errEmail", err.email);
    const c = setError("pesan", "errPesan", err.pesan);
    if (!(a && b && c)) return;
    simpanPesan(nama, email, pesan);
    const sukses = document.getElementById("kontakSukses");
    sukses.textContent = "Terima kasih, " + nama + ". Pesan Anda sudah terkirim.";
    sukses.hidden = false;
    this.reset();
    renderRiwayat();
  });
  document.getElementById("hapusRiwayat").addEventListener("click", function () {
    localStorage.removeItem(KEY_PESAN);
    renderRiwayat();
  });
}

/* ---------- FORM KONTAK DI index.html LAMA (id: name, email, message) ---------- */
function initFormIndex() {
  const form = document.querySelector(".contact-form form");
  if (!form || document.getElementById("formKontak")) return;
  form.setAttribute("novalidate", "");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const nama = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("message").value.trim();
    const err = cekKontak(nama, email, pesan);
    const pertama = err.nama || err.email || err.pesan;
    if (pertama) {
      tampilToast(pertama);
      return;
    }
    simpanPesan(nama, email, pesan);
    tampilToast("Pesan berhasil dikirim. Terima kasih!");
    this.reset();
  });
}

/* ---------- INISIALISASI ---------- */
document.addEventListener("DOMContentLoaded", function () {
  perbaruiBadge();

  // Menu hamburger (mobile) - class "active" sesuai style.css lama
  const tombolMenu = document.getElementById("menuToggle");
  const nav = document.querySelector(".navbar");
  if (tombolMenu && nav) {
    tombolMenu.addEventListener("click", function () { nav.classList.toggle("active"); });
  }

  // Semua tombol dengan atribut data-tambah="ID" -> masuk keranjang
  document.addEventListener("click", function (e) {
    const tombol = e.target.closest("[data-tambah]");
    if (tombol) tambahKeKeranjang(Number(tombol.dataset.tambah));
  });

  // jQuery: kolom Search di header -> tekan Enter membuka produk.html
  if (window.jQuery) {
    $(".search-bar").on("keypress", function (e) {
      if (e.which === 13) {
        const kata = $(this).val().trim();
        window.location.href = "produk.html?cari=" + encodeURIComponent(kata);
      }
    });
  }

  // Jalankan fungsi sesuai halaman (selection berdasarkan elemen yang ada)
  if (document.getElementById("daftarProduk")) initProduk();
  if (document.getElementById("isiKeranjang")) initKeranjang();
  if (document.getElementById("formKontak")) initKontak();
  initFormIndex();
});