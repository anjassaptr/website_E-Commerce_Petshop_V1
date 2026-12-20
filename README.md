#  website e-commerce Petshop V1

Website e-commerce petshop untuk kebutuhan kucing: makanan, pasir, dan aksesoris. Pemesanan diselesaikan lewat checkout via WhatsApp.

🔗 **Demo:** https://websitee-commercepetshopv1.vercel.app

> **Status:** tahap pengembangan antarmuka (layouting). Fitur login dan pembayaran online belum tersedia.

## Fitur

- **Landing page** sebagai beranda yang memperkenalkan toko
- **Katalog produk** dengan kartu produk
- **Keranjang belanja** yang dikelola dengan React Context
- **Checkout via WhatsApp**, tanpa sistem pembayaran online
- **Tampilan responsif** untuk HP dan desktop
- Ilustrasi komponen khusus untuk mempercantik tampilan

## Teknologi

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- CSS (`src/index.css`)
- Desain UI dibuat di [Penpot](https://penpot.app/)
- Deploy di [Vercel](https://vercel.com/)

## Struktur Project

```
sister-petshop/
├── public/
│   └── images/          # logo, banner, dan foto produk
├── src/
│   ├── components/      # Navbar, Footer, ProductCard, Illustrations
│   ├── context/         # CartContext (state keranjang)
│   ├── data/            # products.js (data produk)
│   ├── pages/           # LandingPage, KatalogPage, KeranjangPage
│   ├── App.jsx
│   ├── config.js        # konfigurasi toko
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Menjalankan di Komputer Sendiri

Pastikan [Node.js](https://nodejs.org/) sudah terpasang.

```bash
# 1. Clone repository
git clone https://github.com/anjassaptr/website_E-Commerce_Petshop_V1.git
cd website_E-Commerce_Petshop_V1

# 2. Pasang dependensi
npm install

# 3. Jalankan mode pengembangan
npm run dev
```

Lalu buka `http://localhost:5173` di browser.

## Rencana Pengembangan

- [ ] Penyempurnaan tampilan dan layout
- [ ] Fitur login pengguna
- [ ] Sistem pembayaran online

## Pembuat

Dibuat oleh [@anjassaptr](https://github.com/anjassaptr).
