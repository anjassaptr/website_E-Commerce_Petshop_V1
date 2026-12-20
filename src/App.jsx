import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import KatalogPage from './pages/KatalogPage';
import KeranjangPage from './pages/KeranjangPage';

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  return null;
}

function ToastBanner() {
  const { toast } = useCart();
  if (!toast) return null;

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 bg-[#3D2E1E] text-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
      <CheckCircle2 className="w-4 h-4 text-[#A6BF84] shrink-0" />
      <span>{toast}</span>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollHandler />
        <div className="min-h-screen flex flex-col bg-[#FAF6ED]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/katalog" element={<KatalogPage />} />
              <Route path="/keranjang" element={<KeranjangPage />} />
            </Routes>
          </main>
          <Footer />
          <ToastBanner />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
