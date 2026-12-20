import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { STORE_WA_NUMBER } from '../config';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { showToast } = useCart();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Terima kasih! Info promo akan dikirim ke ' + email.trim());
    setEmail('');
  };

  return (
    <footer id="kontak" className="bg-[#DD8470] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-sister-petshop.png"
                alt="Logo Sister Petshop"
                className="w-10 h-10 rounded-full object-cover bg-[#FAF6ED] ring-2 ring-white/30"
              />
              <span className="font-display font-bold text-xl">Sister Petshop</span>
            </div>
            <p className="text-sm text-white/90 leading-relaxed max-w-xs">
              Toko kebutuhan kucing terpercaya: makanan kucing, pasir wangi, dan aksesoris
              pilihan dengan harga bersahabat.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {['FB', 'IG', 'TT', 'WA'].map((label) =>
                label === 'WA' ? (
                  <a
                    key={label}
                    href={`https://wa.me/${STORE_WA_NUMBER}?text=${encodeURIComponent(
                      'Halo Sister Petshop, saya ingin tanya produk kucing.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-[11px] font-display font-bold transition-colors"
                  >
                    {label}
                  </a>
                ) : (
                  <a
                    key={label}
                    href="#kontak"
                    onClick={(e) => {
                      e.preventDefault();
                      showToast(`Sister Petshop ${label} siap melayani Anda`);
                    }}
                    className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-[11px] font-display font-bold transition-colors"
                  >
                    {label}
                  </a>
                )
              )}
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display font-bold text-base">Info Promo &amp; Stok Baru</h4>
            <p className="text-sm text-white/90 leading-relaxed">
              Dapatkan info diskon makanan &amp; pasir kucing langsung ke email Anda.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-stretch max-w-sm">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukkan email Anda"
                className="flex-1 px-4 py-2.5 rounded-l-xl bg-white text-[#3D2E1E] placeholder:text-[#8C8275] text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-r-xl bg-[#E09B8C] hover:bg-[#CC725E] border border-white/25 font-display font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer"
              >
                DAFTAR
              </button>
            </form>
          </div>

          {/* Menu Cepat */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-display font-bold text-base">Menu Cepat</h4>
            <ul className="space-y-2 text-sm text-white/90">
              <li>
                <Link to="/katalog" className="hover:text-white transition-colors">
                  Katalog Produk
                </Link>
              </li>
              <li>
                <Link to="/katalog?kategori=makanan" className="hover:text-white transition-colors">
                  Makanan Kucing
                </Link>
              </li>
              <li>
                <Link to="/katalog?kategori=pasir" className="hover:text-white transition-colors">
                  Pasir Kucing
                </Link>
              </li>
              <li>
                <Link to="/katalog?kategori=aksesoris" className="hover:text-white transition-colors">
                  Aksesoris
                </Link>
              </li>
              <li>
                <Link to="/keranjang" className="hover:text-white transition-colors">
                  Keranjang Belanja
                </Link>
              </li>
            </ul>
          </div>

          {/* Layanan Pelanggan */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-display font-bold text-base">Layanan Pelanggan</h4>
            <ul className="space-y-2 text-sm text-white/90">
              <li>
                <a href="#keunggulan" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#keunggulan" className="hover:text-white transition-colors">
                  Info Pengiriman
                </a>
              </li>
              <li>
                <a href="#keunggulan" className="hover:text-white transition-colors">
                  Garansi Retur
                </a>
              </li>
              <li>
                <a href="#kontak" className="hover:text-white transition-colors">
                  Kebijakan Privasi
                </a>
              </li>
              <li>
                <a href="#kontak" className="hover:text-white transition-colors">
                  Syarat &amp; Ketentuan
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/25 mt-10 pt-6 text-center text-xs text-white/85">
          &copy; 2026 Sister Petshop. Hak Cipta Dilindungi.
        </div>
      </div>
    </footer>
  );
}
