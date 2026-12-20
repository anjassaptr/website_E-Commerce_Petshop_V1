import { Link } from 'react-router-dom';
import {
  Headphones,
  Heart,
  Leaf,
  PackageCheck,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { CategoryIllustration } from '../components/Illustrations';

export default function LandingPage() {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <div className="pb-4">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#6E6254]">
              <span>Kualitas Terbaik Untuk Anabul</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-tight uppercase text-[#3D2E1E]">
              <span className="block">KEBUTUHAN</span>
              <span className="block">KUCING TERBAIK</span>
            </h1>

            <div className="space-y-2 max-w-lg">
              <p className="font-display font-bold text-[#3D2E1E] text-base sm:text-lg">
                Makanan, Pasir &amp; Aksesoris Pilihan ♡
              </p>
              <p className="text-sm sm:text-[15px] text-[#6E6254] leading-relaxed">
                Sedia pakan kucing bernutrisi, pasir wangi cepat menggumpal, dan aksesoris lucu
                untuk kucing kesayangan Anda.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                to="/katalog"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#3D2E1E] hover:bg-[#2C221A] text-white font-display font-bold text-xs sm:text-sm tracking-wide uppercase shadow-md transition-colors"
              >
                <ShoppingCart className="w-4 h-4" />
                BELANJA SEKARANG
              </Link>
              <Link
                to="/katalog"
                className="text-sm font-display font-bold text-[#3D2E1E] hover:text-[#DD8470] transition-colors"
              >
                Lihat Katalog →
              </Link>
            </div>

            {/* Trust Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#EAE2D3]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#EFF4E6] flex items-center justify-center shrink-0">
                  <Leaf className="w-5 h-5 text-[#5C8738]" />
                </div>
                <div>
                  <div className="font-display font-bold text-xs text-[#3D2E1E]">100% Original</div>
                  <div className="text-[11px] text-[#8C8275]">Produk Resmi &amp; Segar</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#EFF4E6] flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5 text-[#5C8738]" />
                </div>
                <div>
                  <div className="font-display font-bold text-xs text-[#3D2E1E]">Kirim Cepat</div>
                  <div className="text-[11px] text-[#8C8275]">Gratis Ongkir Min. Rp 150rb</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#EFF4E6] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#5C8738]" />
                </div>
                <div>
                  <div className="font-display font-bold text-xs text-[#3D2E1E]">Bayar Aman</div>
                  <div className="text-[11px] text-[#8C8275]">QRIS, Transfer &amp; COD</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <img
              src="/images/logo-sister-petshop.png"
              alt="Sister Petshop — Caring for your pets like family"
              className="w-72 sm:w-96 lg:w-[420px] h-auto rounded-full shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Belanja per Kategori */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="flex items-center justify-center gap-4 mb-8">
          <span className="hidden sm:block h-px w-14 bg-[#DCD4C8]" />
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#3D2E1E] text-center">
            <span>Belanja per </span>
            <span className="text-[#DD8470]">Kategori</span>
          </h2>
          <span className="hidden sm:block h-px w-14 bg-[#DCD4C8]" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-2xl border border-[#EAE2D3] p-4 sm:p-5 card-shadow flex flex-col items-center text-center transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="w-full h-28 sm:h-32 rounded-xl bg-[#F6F2E8] flex items-center justify-center mb-4">
                <CategoryIllustration categoryId={cat.id} />
              </div>

              <h3 className="font-display font-bold text-[#3D2E1E] text-sm sm:text-base">
                {cat.name}
              </h3>
              <p className="text-xs text-[#8C8275] mt-1 mb-4">{cat.subtitle}</p>

              <Link
                to={`/katalog?kategori=${cat.id}`}
                className="mt-auto w-full sm:w-auto px-5 py-2 rounded-full bg-[#3D2E1E] hover:bg-[#2C221A] text-white font-display font-bold text-[11px] tracking-wide uppercase inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                LIHAT PRODUK
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Produk Terlaris */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="flex items-center justify-between mb-8">
          <div className="hidden sm:block w-24" />
          <div className="flex items-center gap-4">
            <span className="hidden sm:block h-px w-12 bg-[#DCD4C8]" />
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#3D2E1E]">
              Produk Terlaris
            </h2>
            <span className="hidden sm:block h-px w-12 bg-[#DCD4C8]" />
          </div>
          <Link
            to="/katalog"
            className="text-xs sm:text-sm font-display font-bold text-[#3D2E1E] hover:text-[#DD8470] transition-colors"
          >
            Lihat Semua →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Store Info Banner (Updated Penpot Design) */}
      <section id="promo" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8">
        <Link
          to="/katalog"
          className="block rounded-3xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
        >
          <img
            src="/images/banner-sister-petshop.png"
            alt="Sister Pet Shop menyediakan Makanan Kucing, Pasir Kucing, Accessories, Pakan Ayam, Pakan Burung - Jl. Raya Parung Bogor No. 69"
            className="w-full h-auto object-cover"
          />
        </Link>
      </section>

      {/* Keunggulan Strip */}
      <section id="keunggulan" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-[#EFF4E6] flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5 text-[#3B4D28] fill-[#3B4D28]" />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-[#3D2E1E]">Disukai Kucing</div>
              <div className="text-xs text-[#8C8275]">Pakan segar &amp; pasir bebas debu</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-[#EFF4E6] flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 text-[#3B4D28] fill-[#3B4D28]" />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-[#3D2E1E]">Kualitas Terjamin</div>
              <div className="text-xs text-[#8C8275]">Produk pilihan terbaik &amp; original</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-[#EFF4E6] flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5 text-[#3B4D28]" />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-[#3D2E1E]">CS Ramah 24/7</div>
              <div className="text-xs text-[#8C8275]">Siap bantu konsultasi anabul</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-[#EFF4E6] flex items-center justify-center shrink-0">
              <PackageCheck className="w-5 h-5 text-[#3B4D28]" />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-[#3D2E1E]">Garansi Tukar</div>
              <div className="text-xs text-[#8C8275]">Salah kirim bisa retur mudah</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
