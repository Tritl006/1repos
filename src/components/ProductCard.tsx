import { Eye, Heart, ShoppingBag, Tag } from 'lucide-react';
import type { Product } from '@/data/types';
import { Rating, formatPrice } from './Rating';

interface ProductCardProps {
  product: Product;
  inWishlist: boolean;
  onAddToCart: (p: Product) => void;
  onQuickView: (p: Product) => void;
  onToggleWishlist: (id: number) => void;
}

export function ProductCard({
  product,
  inWishlist,
  onAddToCart,
  onQuickView,
  onToggleWishlist,
}: ProductCardProps) {
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:border-emerald-200 hover:-translate-y-0.5 transition-all duration-300 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
          <span className="inline-flex items-center gap-1 bg-white/90 backdrop-blur text-emerald-700 text-[11px] font-semibold px-2 py-1 rounded-md shadow-sm">
            <Tag size={10} />
            {product.categoryLabel}
          </span>
          {discount > 0 && (
            <span className="bg-amber-500 text-white text-[11px] font-bold px-2 py-1 rounded-md shadow-sm w-fit">
              −{discount}%
            </span>
          )}
        </div>
        <button
          onClick={() => onToggleWishlist(product.id)}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition ${
            inWishlist
              ? 'bg-amber-500 text-white'
              : 'bg-white/90 text-slate-600 hover:bg-white hover:text-amber-500'
          }`}
          aria-label="В избранное"
        >
          <Heart size={16} className={inWishlist ? 'fill-white' : ''} />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-slate-900 leading-snug min-h-[2.5rem] line-clamp-2">
          {product.title}
        </h3>
        <div className="mt-1.5">
          <Rating rating={product.rating} reviews={product.reviews} />
        </div>

        <div className="mt-3 flex items-end gap-2">
          <span className="text-lg font-bold text-slate-900">
            {formatPrice(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-sm text-slate-400 line-through mb-0.5">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>

        <div className="mt-4 flex gap-2 mt-auto pt-3">
          <button
            onClick={() => onAddToCart(product)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold py-2.5 transition shadow-sm hover:shadow"
          >
            <ShoppingBag size={16} />
            В корзину
          </button>
          <button
            onClick={() => onQuickView(product)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:border-emerald-400 hover:text-emerald-600 transition"
            aria-label="Быстрый просмотр"
          >
            <Eye size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
