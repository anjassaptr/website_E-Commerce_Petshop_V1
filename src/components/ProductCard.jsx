import { ShoppingCart, Star } from 'lucide-react';
import { formatRupiah } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl border border-[#EAE2D3] p-4 card-shadow flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
      <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#F6F2E8] mb-3.5">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <h3 className="font-display font-bold text-[#3D2E1E] text-[15px] leading-snug line-clamp-1">
        {product.name}
      </h3>

      <div className="flex items-center gap-1.5 mt-1 text-xs text-[#8C8275]">
        <Star className="w-3.5 h-3.5 fill-[#F5B041] text-[#F5B041]" />
        <span className="font-semibold text-[#6E6254]">{product.rating.toFixed(1)}</span>
        <span>•</span>
        <span>{product.soldText}</span>
      </div>

      <div className="mt-2.5 mb-3.5 font-display font-extrabold text-[18px] text-[#DD8470]">
        {formatRupiah(product.price)}
      </div>

      <button
        type="button"
        onClick={() => addToCart(product.id, 1)}
        className="mt-auto w-full py-2.5 px-4 rounded-full bg-[#E09B8C] hover:bg-[#DD8470] text-white font-display font-bold text-xs tracking-wide uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <ShoppingCart className="w-3.5 h-3.5" />
        + KERANJANG
      </button>
    </div>
  );
}
