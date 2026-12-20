import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

const PRICE_RANGES = [
  { id: 'under-50', label: 'Di bawah Rp 50.000', min: 0, max: 49999 },
  { id: '50-100', label: 'Rp 50.000 - Rp 100.000', min: 50000, max: 100000 },
  { id: 'over-100', label: 'Di atas Rp 100.000', min: 100001, max: Infinity },
];

export default function KatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('kategori') || 'semua';

  const [searchQuery, setSearchQuery] = useState('');
  const [activePill, setActivePill] = useState(initialCat);
  const [selectedCategories, setSelectedCategories] = useState(
    initialCat !== 'semua' ? [initialCat] : []
  );
  const [selectedPrices, setSelectedPrices] = useState([]);
  const [sortBy, setSortBy] = useState('terlaris');
  const [page, setPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const searchInputRef = useRef(null);

  useEffect(() => {
    const cat = searchParams.get('kategori') || 'semua';
    setActivePill(cat);
    setSelectedCategories(cat !== 'semua' ? [cat] : []);
    setPage(1);
    if (searchParams.get('focus') === 'search') {
      searchInputRef.current?.focus();
    }
  }, [searchParams]);

  const handlePillClick = (catId) => {
    setActivePill(catId);
    setSelectedCategories(catId === 'semua' ? [] : [catId]);
    setPage(1);
    if (catId === 'semua') {
      searchParams.delete('kategori');
    } else {
      searchParams.set('kategori', catId);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const toggleCategoryCheck = (catId) => {
    setActivePill('custom');
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
    setPage(1);
  };

  const togglePriceCheck = (priceId) => {
    setSelectedPrices((prev) =>
      prev.includes(priceId) ? prev.filter((id) => id !== priceId) : [...prev, priceId]
    );
    setPage(1);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setActivePill('semua');
    setSelectedCategories([]);
    setSelectedPrices([]);
    setSortBy('terlaris');
    setPage(1);
    searchParams.delete('kategori');
    setSearchParams(searchParams, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.variant.toLowerCase().includes(q)
      );
    }

    if (selectedCategories.length > 0) {
      list = list.filter((p) => selectedCategories.includes(p.category));
    }

    if (selectedPrices.length > 0) {
      list = list.filter((p) =>
        selectedPrices.some((pid) => {
          const range = PRICE_RANGES.find((r) => r.id === pid);
          return range && p.price >= range.min && p.price <= range.max;
        })
      );
    }

    switch (sortBy) {
      case 'termurah':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'termahal':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'terlaris':
      default:
        list.sort((a, b) => b.soldNum - a.soldNum);
        break;
    }

    return list;
  }, [searchQuery, selectedCategories, selectedPrices, sortBy]);

  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const paginatedProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8">
      {/* Breadcrumb */}
      <nav className="text-xs text-[#8C8275] mb-2" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-[#DD8470]">
          Beranda
        </Link>{' '}
        / <span className="text-[#3D2E1E] font-semibold">Katalog Produk</span>
      </nav>

      {/* Header + Search */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#3D2E1E]">
            Katalog Produk Kucing
          </h1>
          <p className="text-sm text-[#6E6254] mt-1">
            Menampilkan {filteredProducts.length} produk pilihan untuk kucing kesayangan Anda
          </p>
        </div>

        <div className="relative w-full md:w-[380px]">
          <Search className="w-4 h-4 text-[#8C8275] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Cari makanan, pasir, atau aksesoris..."
            className="w-full pl-11 pr-9 py-3 rounded-full bg-white border border-[#EAE2D3] text-sm text-[#3D2E1E] placeholder:text-[#8C8275] focus:outline-none focus:border-[#3D2E1E]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8C8275] hover:text-[#3D2E1E] cursor-pointer"
              aria-label="Hapus pencarian"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills + Sort */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => handlePillClick('semua')}
            className={`px-4 py-2 rounded-full text-xs font-display font-bold whitespace-nowrap transition-colors cursor-pointer ${
              activePill === 'semua'
                ? 'bg-[#3D2E1E] text-white'
                : 'bg-white border border-[#EAE2D3] text-[#3D2E1E] hover:border-[#3D2E1E]'
            }`}
          >
            Semua Produk
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handlePillClick(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-display font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activePill === cat.id
                  ? 'bg-[#3D2E1E] text-white'
                  : 'bg-white border border-[#EAE2D3] text-[#3D2E1E] hover:border-[#3D2E1E]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMobileFilterOpen((v) => !v)}
            className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#EAE2D3] text-xs font-display font-bold text-[#3D2E1E] cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filter
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Urutkan produk"
            className="px-4 py-2 rounded-full bg-white border border-[#EAE2D3] text-xs font-display font-semibold text-[#3D2E1E] focus:outline-none focus:border-[#3D2E1E] cursor-pointer"
          >
            <option value="terlaris">Urutkan: Terlaris</option>
            <option value="termurah">Urutkan: Termurah</option>
            <option value="termahal">Urutkan: Termahal</option>
            <option value="rating">Urutkan: Rating Tertinggi</option>
          </select>
        </div>
      </div>

      {/* Main Content: Sidebar Filter + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Sidebar Filter */}
        <aside
          className={`lg:col-span-3 bg-white rounded-2xl border border-[#EAE2D3] p-5 card-shadow ${
            mobileFilterOpen ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-base text-[#3D2E1E]">Filter Produk</h2>
            {(selectedCategories.length > 0 || selectedPrices.length > 0 || searchQuery) && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-[#DD8470] hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>

          <div className="border-t border-[#EAE2D3] pt-4 mb-5">
            <h3 className="font-display font-bold text-xs uppercase tracking-wide text-[#3D2E1E] mb-3">
              Kategori
            </h3>
            <div className="space-y-2.5">
              {CATEGORIES.map((cat) => {
                const checked = selectedCategories.includes(cat.id);
                return (
                  <label
                    key={cat.id}
                    className="flex items-center gap-2.5 text-sm text-[#6E6254] cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCategoryCheck(cat.id)}
                      className="w-4 h-4 accent-[#3D2E1E] rounded cursor-pointer"
                    />
                    <span>
                      {cat.name} ({cat.count})
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#EAE2D3] pt-4 mb-5">
            <h3 className="font-display font-bold text-xs uppercase tracking-wide text-[#3D2E1E] mb-3">
              Rentang Harga
            </h3>
            <div className="space-y-2.5">
              {PRICE_RANGES.map((range) => {
                const checked = selectedPrices.includes(range.id);
                return (
                  <label
                    key={range.id}
                    className="flex items-center gap-2.5 text-sm text-[#6E6254] cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => togglePriceCheck(range.id)}
                      className="w-4 h-4 accent-[#3D2E1E] rounded cursor-pointer"
                    />
                    <span>{range.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileFilterOpen(false)}
            className="w-full py-2.5 rounded-full bg-[#3D2E1E] hover:bg-[#2C221A] text-white font-display font-bold text-xs tracking-wide uppercase transition-colors cursor-pointer"
          >
            TERAPKAN FILTER
          </button>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {paginatedProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#EAE2D3] p-10 text-center card-shadow">
              <p className="font-display font-bold text-lg text-[#3D2E1E]">
                Produk tidak ditemukan
              </p>
              <p className="text-sm text-[#6E6254] mt-1 mb-4">
                Coba ubah kata kunci pencarian atau reset filter kategori &amp; harga.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-6 py-2.5 rounded-full bg-[#3D2E1E] hover:bg-[#2C221A] text-white font-display font-bold text-xs uppercase cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {filteredProducts.length > 0 && (
            <div className="flex items-center justify-center gap-2 mt-9">
              <button
                type="button"
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="w-9 h-9 rounded-full bg-white border border-[#EAE2D3] flex items-center justify-center text-[#6E6254] disabled:opacity-40 hover:border-[#3D2E1E] cursor-pointer"
                aria-label="Halaman sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`w-9 h-9 rounded-full text-xs font-display font-bold transition-colors cursor-pointer ${
                    page === num
                      ? 'bg-[#3D2E1E] text-white'
                      : 'bg-white border border-[#EAE2D3] text-[#3D2E1E] hover:border-[#3D2E1E]'
                  }`}
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                disabled={page === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="w-9 h-9 rounded-full bg-white border border-[#EAE2D3] flex items-center justify-center text-[#6E6254] disabled:opacity-40 hover:border-[#3D2E1E] cursor-pointer"
                aria-label="Halaman berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
