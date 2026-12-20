import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalBadgeCount, showToast } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors pb-1 ${
      isActive
        ? 'text-white border-b-2 border-white'
        : 'text-white/90 hover:text-white'
    }`;

  const handleAnchorNav = (path) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-[#DD8470] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
          {/* Mobile menu button + Brand */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2 -ml-2 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
              aria-label="Buka menu navigasi"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <Link to="/" className="flex items-center gap-2.5 group">
              <img
                src="/images/logo-sister-petshop.png"
                alt="Logo Sister Petshop"
                className="w-10 h-10 rounded-full object-cover bg-[#FAF6ED] ring-2 ring-white/30 group-hover:scale-105 transition-transform"
              />
              <div>
                <div className="font-display font-bold text-lg sm:text-xl leading-tight tracking-tight">
                  Sister Petshop
                </div>
                <div className="hidden sm:block text-[10px] tracking-[0.14em] uppercase text-white/85 font-semibold">
                  Kebutuhan Lengkap Kucing Kesayangan
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi utama">
            <NavLink to="/" end className={navLinkClass}>
              Beranda
            </NavLink>
            <NavLink to="/katalog" className={navLinkClass}>
              Katalog
            </NavLink>
            <button
              type="button"
              onClick={() => handleAnchorNav('/#keunggulan')}
              className="text-sm font-semibold text-white/90 hover:text-white pb-1 cursor-pointer"
            >
              Tentang Kami
            </button>
            <button
              type="button"
              onClick={() => handleAnchorNav('/#promo')}
              className="text-sm font-semibold text-white/90 hover:text-white pb-1 cursor-pointer"
            >
              Promo
            </button>
            <button
              type="button"
              onClick={() => handleAnchorNav('/#kontak')}
              className="text-sm font-semibold text-white/90 hover:text-white pb-1 cursor-pointer"
            >
              Kontak
            </button>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => navigate('/katalog?focus=search')}
              className="p-2 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
              aria-label="Cari produk"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => showToast('Masuk sebagai Pelanggan Sister Petshop')}
              className="hidden sm:inline-flex p-2 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
              aria-label="Akun"
            >
              <User className="w-5 h-5" />
            </button>

            <Link
              to="/keranjang"
              className="relative p-2 rounded-full hover:bg-white/15 transition-colors"
              aria-label="Keranjang Belanja"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalBadgeCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-[#F5B041] text-[#2C221A] text-[11px] font-display font-extrabold flex items-center justify-center shadow-sm">
                  {totalBadgeCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Wavy bottom edge matching Penpot header */}
      <div className="w-full overflow-hidden leading-none pointer-events-none -mt-px">
        <svg
          viewBox="0 0 1440 24"
          preserveAspectRatio="none"
          className="w-full h-4 sm:h-5 block"
        >
          <path
            d="M0,0 L1440,0 L1440,8 C1260,22 1080,4 900,14 C720,24 540,4 360,14 C180,24 90,8 0,14 Z"
            fill="#DD8470"
          />
        </svg>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#DD8470] border-t border-white/20 px-4 py-4 space-y-2 shadow-lg">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="block py-2 px-3 rounded-xl text-white font-semibold hover:bg-white/15"
          >
            Beranda
          </Link>
          <Link
            to="/katalog"
            onClick={() => setMobileOpen(false)}
            className="block py-2 px-3 rounded-xl text-white font-semibold hover:bg-white/15"
          >
            Katalog Produk
          </Link>
          <button
            type="button"
            onClick={() => handleAnchorNav('/#keunggulan')}
            className="w-full text-left py-2 px-3 rounded-xl text-white font-semibold hover:bg-white/15 cursor-pointer"
          >
            Tentang Kami
          </button>
          <button
            type="button"
            onClick={() => handleAnchorNav('/#promo')}
            className="w-full text-left py-2 px-3 rounded-xl text-white font-semibold hover:bg-white/15 cursor-pointer"
          >
            Promo
          </button>
          <Link
            to="/keranjang"
            onClick={() => setMobileOpen(false)}
            className="block py-2 px-3 rounded-xl text-white font-semibold hover:bg-white/15"
          >
            Keranjang Belanja ({totalBadgeCount})
          </Link>
        </div>
      )}
    </header>
  );
}
