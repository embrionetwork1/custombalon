# 🎈 Custom Balloon Arrangement — Website Documentation

## 📁 Struktur File

```
balloon-website/
├── index.html               ← Homepage
├── produk.html              ← Halaman Kategori Produk
├── decor.html               ← Balloon Decor (list produk + filter)
├── bouquet.html             ← Balloon Bouquet (list produk + filter)
├── tepuk.html               ← Balloon Tepuk (list produk + tabel harga)
├── baloncustombesar.html    ← Balon Custom Besar
│
├── bd01.html                ← Detail: Birthday Arch Pink Gold
├── bd02.html                ← Detail: Full Room Birthday Pastel
├── bb01.html                ← Detail: Bouquet Wisuda Pink Elegant
├── bt01.html                ← Detail: Balloon Tepuk Sablon 1 Warna
├── bcb01.html               ← Detail: Boneka Joget Standard
│
├── assets/
│   ├── css/
│   │   ├── style.css        ← Global styles (navbar, cards, buttons, dll)
│   │   └── home.css         ← Homepage-specific styles
│   ├── js/
│   │   └── main.js          ← JavaScript (navbar, slider, filter, WA, dll)
│   └── img/
│       └── logo.png         ← Logo toko
│
└── README.md                ← Dokumentasi ini
```

---

## ⚙️ Konfigurasi Penting

### 1. Ganti Nomor WhatsApp
Buka file `assets/js/main.js`, cari baris:
```js
const WA_NUMBER = '6281234567890';
```
Ganti dengan nomor WA bisnis kamu (format internasional tanpa +).

### 2. Ganti Nomor WA di halaman detail produk
Setiap file detail produk (bd01.html, bb01.html, dll) punya variabel:
```js
const WA = '6281234567890';
```
Ganti semua dengan nomor WA kamu.

### 3. Update Google Maps Embed
Di `index.html`, cari tag `<iframe>` di section `#kontak` dan ganti URL embed dengan link Maps lokasi workshop kamu.

### 4. Ganti Gambar Produk
Semua gambar produk saat ini menggunakan emoji placeholder.
Untuk mengganti dengan foto asli:
```html
<!-- Ganti div emoji ini: -->
<div style="...font-size:4rem;">🎂</div>

<!-- Dengan img tag: -->
<img src="assets/img/bd01-photo.jpg" alt="Birthday Arch Pink Gold" style="width:100%;height:100%;object-fit:cover;">
```

---

## 🎨 Kustomisasi Design

### Warna Utama
Di `assets/css/style.css`, variabel CSS:
```css
--pink:        #E91E8C;   /* Warna utama pink */
--pink-deep:   #C4006E;   /* Pink gelap */
--gold:        #F0B429;   /* Aksen emas */
```
Ubah nilai ini untuk mengganti color scheme.

### Font
Website menggunakan Google Fonts:
- `Playfair Display` — judul/heading
- `Dancing Script` — teks scripty/dekoratif
- `DM Sans` — body text

---

## 📦 Cara Menambah Produk Baru

### 1. Tambah Card di halaman kategori (misal decor.html):
```html
<div class="product-card" data-occasion="wedding" data-price="7000000" data-subcat="wedding" onclick="location.href='bd13.html'">
  <div class="card-img">
    <img src="assets/img/bd13.jpg" alt="Nama Produk">
    <span class="card-badge hot">New</span>
  </div>
  <div class="card-body">
    <div class="card-code">BD-13</div>
    <div class="card-name">Nama Produk Baru</div>
    <div class="card-price">Rp 7.000.000 <small>/ paket</small></div>
    <a href="bd13.html" class="card-btn">Lihat Detail →</a>
  </div>
</div>
```

### 2. Buat halaman detail baru (bd13.html):
Duplikat file `bd01.html`, lalu ganti:
- Nama produk, kode, harga
- Deskripsi & isi paket
- `BASE_PRICE` di script
- Gambar/emoji

---

## 📱 Fitur Website

| Fitur | Keterangan |
|-------|-----------|
| ✅ Navbar sticky + dropdown | Desktop & mobile hamburger |
| ✅ Floating WA button | Selalu ada di semua halaman |
| ✅ Floating Order Form | Form cepat kirim ke WA |
| ✅ Filter sidebar | Acara + range harga (desktop) |
| ✅ Subcat tabs | Filter kategori di halaman produk |
| ✅ Search produk | Cari by nama/kode |
| ✅ Testimonial slider | Auto-play + manual |
| ✅ Gallery tabs | Filter by kategori |
| ✅ FAQ accordion | Toggle open/close |
| ✅ Scroll reveal | Fade-up animation |
| ✅ Trust bar marquee | Scrolling text |
| ✅ Logo clients marquee | Scrolling logos |
| ✅ Color picker | Di halaman detail produk |
| ✅ Qty calculator | Kalkulasi harga otomatis |
| ✅ WA message auto-fill | Format pesan otomatis |

---

## 🔧 Deploy

Website ini adalah **pure static HTML** — tidak butuh server, database, atau build process.

### Cara deploy:
1. **Manual**: Upload semua file ke hosting (cPanel, Niagahoster, dll)
2. **GitHub Pages**: Push ke repo GitHub, aktifkan GitHub Pages
3. **Netlify**: Drag & drop folder ke netlify.com/drop
4. **Vercel**: Connect repo GitHub, deploy otomatis

### Domain:
Arahkan domain `customballoonarrangement.com` ke folder root website.

---

## 📞 Kontak Developer

Untuk pertanyaan teknis atau pengembangan lanjutan website ini, hubungi via WhatsApp.

---

*Custom Balloon Arrangement © 2021 — Every Moment, Made More Special* 🎈
