import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { formatRupiah } from '../data/products';
import { useCart } from '../context/CartContext';
import { STORE_WA_DISPLAY, STORE_WA_NUMBER } from '../config';

export default function KeranjangPage() {
  const {
    detailedItems,
    selectedItems,
    selectedUnits,
    subtotal,
    discount,
    shippingCost,
    totalPay,
    promoCode,
    updateQty,
    toggleSelect,
    toggleSelectAll,
    removeSelected,
    applyPromo,
    clearSelectedAfterCheckout,
  } = useCart();

  const [promoInput, setPromoInput] = useState(promoCode || 'SISTER30');
  const [promoFeedback, setPromoFeedback] = useState(null);
  const [waModalOpen, setWaModalOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerNote, setCustomerNote] = useState('');
  const [orderSent, setOrderSent] = useState(false);

  const allSelected =
    detailedItems.length > 0 && detailedItems.every((item) => item.selected);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const res = applyPromo(promoInput);
    setPromoFeedback(res);
  };

  const waMessage = useMemo(() => {
    const itemLines = selectedItems
      .map(
        ({ product, qty, subtotal: lineTotal }, idx) =>
          `${idx + 1}. ${product.name} (${product.variant}) x${qty} = ${formatRupiah(lineTotal)}`
      )
      .join('\n');

    const lines = [
      'Halo *Sister Petshop*, saya mau pesan:',
      '',
      itemLines,
      '',
      `Subtotal (${selectedUnits} barang): ${formatRupiah(subtotal)}`,
    ];

    if (discount > 0) {
      lines.push(`Diskon Promo (${promoCode}): - ${formatRupiah(discount)}`);
    }

    lines.push(
      `Estimasi Ongkir: ${shippingCost === 0 ? 'Gratis' : formatRupiah(shippingCost)}`
    );
    lines.push(`*Total Bayar: ${formatRupiah(totalPay)}*`);

    if (customerName.trim() || customerAddress.trim() || customerNote.trim()) {
      lines.push('');
      if (customerName.trim()) lines.push(`Nama: ${customerName.trim()}`);
      if (customerAddress.trim()) lines.push(`Alamat: ${customerAddress.trim()}`);
      if (customerNote.trim()) lines.push(`Catatan: ${customerNote.trim()}`);
    }

    lines.push('', 'Mohon info ketersediaan & pembayarannya ya kak. Terima kasih!');
    return lines.join('\n');
  }, [
    selectedItems,
    selectedUnits,
    subtotal,
    discount,
    promoCode,
    shippingCost,
    totalPay,
    customerName,
    customerAddress,
    customerNote,
  ]);

  const waUrl = `https://wa.me/${STORE_WA_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  const handleOpenWaModal = () => {
    if (selectedItems.length === 0) return;
    setOrderSent(false);
    setWaModalOpen(true);
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setOrderSent(true);
  };

  const handleFinishOrder = () => {
    clearSelectedAfterCheckout();
    setWaModalOpen(false);
    setOrderSent(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 pb-28 lg:pb-12">
      {/* Breadcrumb */}
      <nav className="text-xs text-[#8C8275] mb-2" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-[#DD8470]">
          Beranda
        </Link>{' '}
        / <span className="text-[#3D2E1E] font-semibold">Keranjang Belanja</span>
      </nav>

      <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#3D2E1E] mb-6">
        Keranjang Belanja ({detailedItems.length} Produk)
      </h1>

      {detailedItems.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#EAE2D3] p-10 text-center card-shadow max-w-xl mx-auto my-8">
          <ShoppingBag className="w-12 h-12 text-[#A69C8E] mx-auto mb-3" />
          <h2 className="font-display font-bold text-xl text-[#3D2E1E]">
            Keranjang Belanja Masih Kosong
          </h2>
          <p className="text-sm text-[#6E6254] mt-1 mb-6">
            Yuk pilih makanan, pasir, atau aksesoris terbaik untuk kucing kesayangan Anda!
          </p>
          <Link
            to="/katalog"
            className="inline-flex items-center px-7 py-3 rounded-full bg-[#3D2E1E] hover:bg-[#2C221A] text-white font-display font-bold text-xs uppercase tracking-wide"
          >
            Lihat Katalog Produk
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: Select All + Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {/* Select All Bar */}
            <div className="bg-white rounded-2xl border border-[#EAE2D3] px-5 py-3.5 card-shadow flex items-center justify-between">
              <button
                type="button"
                onClick={toggleSelectAll}
                className="flex items-center gap-3 text-sm font-display font-bold text-[#3D2E1E] cursor-pointer"
              >
                <span
                  className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                    allSelected
                      ? 'bg-[#3D2E1E] border-[#3D2E1E] text-white'
                      : 'bg-white border-[#C8BFAE]'
                  }`}
                >
                  {allSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </span>
                <span>Pilih Semua ({detailedItems.length} Produk)</span>
              </button>

              {selectedItems.length > 0 && (
                <button
                  type="button"
                  onClick={removeSelected}
                  className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#C0483E] hover:underline cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Hapus Terpilih
                </button>
              )}
            </div>

            {/* Cart Item Cards */}
            {detailedItems.map(({ product, qty, selected, subtotal: itemSubtotal }) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-[#EAE2D3] p-4 sm:p-5 card-shadow flex items-center gap-3.5 sm:gap-5"
              >
                <button
                  type="button"
                  onClick={() => toggleSelect(product.id)}
                  aria-label={`Pilih ${product.name}`}
                  className={`w-5 h-5 rounded-md shrink-0 flex items-center justify-center border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#3D2E1E] border-[#3D2E1E] text-white'
                      : 'bg-white border-[#C8BFAE]'
                  }`}
                >
                  {selected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </button>

                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#F6F2E8] shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-sm sm:text-base text-[#3D2E1E] truncate">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#8C8275] mt-0.5">
                    Varian: {product.variant}
                  </p>
                  <div className="text-xs sm:text-sm font-semibold text-[#5C8738] mt-1.5">
                    {formatRupiah(product.price)}{' '}
                    <span className="text-[#8C8275] font-normal">/ pcs</span>
                  </div>

                  {/* Mobile stepper + subtotal */}
                  <div className="flex sm:hidden items-center justify-between mt-3">
                    <div className="inline-flex items-center gap-3 bg-[#F6F2E8] rounded-full px-3 py-1">
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, -1)}
                        className="text-[#3D2E1E] hover:text-[#DD8470] cursor-pointer"
                        aria-label="Kurangi jumlah"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-display font-bold text-xs w-4 text-center">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, 1)}
                        className="text-[#3D2E1E] hover:text-[#DD8470] cursor-pointer"
                        aria-label="Tambah jumlah"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="font-display font-extrabold text-sm text-[#3D2E1E]">
                      {formatRupiah(itemSubtotal)}
                    </div>
                  </div>
                </div>

                {/* Desktop stepper + subtotal */}
                <div className="hidden sm:flex items-center gap-5 shrink-0">
                  <div className="inline-flex items-center gap-3.5 bg-[#F6F2E8] rounded-full px-3.5 py-1.5">
                    <button
                      type="button"
                      onClick={() => updateQty(product.id, -1)}
                      className="text-[#3D2E1E] hover:text-[#DD8470] cursor-pointer"
                      aria-label="Kurangi jumlah"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-display font-bold text-sm w-5 text-center">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(product.id, 1)}
                      className="text-[#3D2E1E] hover:text-[#DD8470] cursor-pointer"
                      aria-label="Tambah jumlah"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="font-display font-extrabold text-base text-[#3D2E1E] w-28 text-right">
                    {formatRupiah(itemSubtotal)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Ringkasan Belanja */}
          <aside className="lg:col-span-4 bg-white rounded-3xl border border-[#EAE2D3] p-6 card-shadow sticky top-28">
            <h2 className="font-display font-extrabold text-lg text-[#3D2E1E] mb-4">
              Ringkasan Belanja
            </h2>

            {/* Promo Input */}
            <form onSubmit={handleApplyPromo} className="mb-2">
              <div className="flex items-center bg-[#F6F2E8] rounded-xl p-1.5 border border-[#EAE2D3]">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Kode promo (SISTER30)"
                  className="flex-1 bg-transparent px-2.5 py-1 text-xs font-display font-bold text-[#3D2E1E] uppercase focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-[#3D2E1E] hover:bg-[#2C221A] text-white font-display font-bold text-[11px] uppercase tracking-wide transition-colors cursor-pointer"
                >
                  PAKAI
                </button>
              </div>
            </form>
            {promoFeedback && (
              <p
                className={`text-[11px] mb-3 ${
                  promoFeedback.ok ? 'text-[#5C8738]' : 'text-[#C0483E]'
                }`}
              >
                {promoFeedback.message}
              </p>
            )}

            <div className="space-y-3 text-sm border-b border-[#EAE2D3] py-4">
              <div className="flex items-center justify-between text-[#6E6254]">
                <span>Total Harga ({selectedUnits} barang)</span>
                <span className="font-display font-bold text-[#3D2E1E]">
                  {formatRupiah(subtotal)}
                </span>
              </div>

              {discount > 0 && (
                <div className="flex items-center justify-between text-[#6E6254]">
                  <span>Diskon Promo ({promoCode})</span>
                  <span className="font-display font-bold text-[#E87A24]">
                    - {formatRupiah(discount)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between text-[#6E6254]">
                <span>Estimasi Ongkos Kirim</span>
                <span className="font-display font-bold text-[#3D2E1E]">
                  {subtotal === 0
                    ? 'Rp 0'
                    : shippingCost === 0
                    ? 'Gratis'
                    : formatRupiah(shippingCost)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between py-4">
              <span className="font-display font-bold text-base text-[#3D2E1E]">Total Bayar</span>
              <span className="font-display font-extrabold text-xl text-[#3D2E1E]">
                {formatRupiah(totalPay)}
              </span>
            </div>

            <button
              type="button"
              disabled={selectedItems.length === 0}
              onClick={handleOpenWaModal}
              className="hidden lg:flex w-full py-3.5 px-4 rounded-full bg-[#3D2E1E] hover:bg-[#2C221A] disabled:opacity-50 text-white font-display font-bold text-xs tracking-wide uppercase shadow-md transition-colors items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              ORDER VIA WHATSAPP
            </button>

            <div className="text-center mt-4">
              <Link
                to="/katalog"
                className="text-xs font-display font-semibold text-[#3D2E1E] hover:text-[#DD8470]"
              >
                ← Lanjut Belanja di Katalog
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Mobile Sticky Checkout Bar */}
      {detailedItems.length > 0 && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#EAE2D3] px-4 py-3 flex items-center justify-between gap-4 shadow-[0_-4px_16px_rgba(61,46,30,0.08)]">
          <div>
            <div className="text-[11px] text-[#6E6254]">Total Bayar</div>
            <div className="font-display font-extrabold text-lg text-[#3D2E1E] leading-tight">
              {formatRupiah(totalPay)}
            </div>
          </div>
          <button
            type="button"
            disabled={selectedItems.length === 0}
            onClick={handleOpenWaModal}
            className="px-5 py-3 rounded-full bg-[#3D2E1E] hover:bg-[#2C221A] disabled:opacity-50 text-white font-display font-bold text-xs tracking-wide uppercase inline-flex items-center gap-1.5 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            ORDER WA ({selectedItems.length})
          </button>
        </div>
      )}

      {/* WhatsApp Order Modal */}
      {waModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-modal-title"
        >
          <div className="bg-white rounded-3xl border border-[#EAE2D3] w-full max-w-lg p-6 sm:p-7 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h2 id="wa-modal-title" className="font-display font-extrabold text-xl text-[#3D2E1E]">
                  Order Langsung via WhatsApp
                </h2>
                <p className="text-xs text-[#6E6254] mt-1">
                  Pesanan Anda akan langsung dikirim ke WhatsApp admin Sister Petshop ({STORE_WA_DISPLAY}).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWaModalOpen(false)}
                className="p-1.5 rounded-full text-[#8C8275] hover:bg-[#F6F2E8] hover:text-[#3D2E1E] cursor-pointer"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {orderSent ? (
              <div className="text-center py-4 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#EFF4E6] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-[#5C8738]" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#3D2E1E]">
                    WhatsApp Terbuka!
                  </h3>
                  <p className="text-sm text-[#6E6254] mt-1">
                    Silakan klik tombol Kirim di WhatsApp untuk meneruskan pesanan Anda ke admin Sister Petshop.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full border border-[#EAE2D3] text-xs font-display font-bold text-[#3D2E1E] hover:border-[#3D2E1E] inline-flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Buka Ulang WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleFinishOrder}
                    className="px-6 py-2.5 rounded-full bg-[#3D2E1E] hover:bg-[#2C221A] text-white text-xs font-display font-bold uppercase cursor-pointer"
                  >
                    Selesai &amp; Kosongkan Terpilih
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSendWhatsApp} className="space-y-4">
                <div>
                  <label className="block text-xs font-display font-bold text-[#3D2E1E] mb-1">
                    Nama Penerima (opsional)
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6ED] border border-[#EAE2D3] text-sm text-[#3D2E1E] focus:outline-none focus:border-[#3D2E1E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-display font-bold text-[#3D2E1E] mb-1">
                    Alamat Pengiriman (opsional)
                  </label>
                  <input
                    type="text"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="Contoh: Jl. Raya Parung No. 12, Kemang, Bogor"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6ED] border border-[#EAE2D3] text-sm text-[#3D2E1E] focus:outline-none focus:border-[#3D2E1E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-display font-bold text-[#3D2E1E] mb-1">
                    Catatan untuk Admin (opsional)
                  </label>
                  <input
                    type="text"
                    value={customerNote}
                    onChange={(e) => setCustomerNote(e.target.value)}
                    placeholder="Contoh: Tolong kirim sore ya kak"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6ED] border border-[#EAE2D3] text-sm text-[#3D2E1E] focus:outline-none focus:border-[#3D2E1E]"
                  />
                </div>

                <div className="bg-[#FAF6ED] border border-[#EAE2D3] rounded-2xl p-3.5">
                  <div className="text-[11px] font-display font-bold uppercase tracking-wide text-[#8C8275] mb-1.5">
                    Preview Pesan WhatsApp
                  </div>
                  <pre className="text-xs text-[#3D2E1E] whitespace-pre-wrap font-sans leading-relaxed max-h-40 overflow-y-auto">
                    {waMessage}
                  </pre>
                </div>

                <div className="flex items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setWaModalOpen(false)}
                    className="px-5 py-2.5 rounded-full border border-[#EAE2D3] text-xs font-display font-bold text-[#6E6254] hover:text-[#3D2E1E] cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-display font-bold uppercase tracking-wide inline-flex items-center gap-2 shadow-sm cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Kirim ke WhatsApp
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
