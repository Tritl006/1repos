import { Heart, ShoppingBag, X } from 'lucide-react';
import type { Product } from '@/data/types';
import { Rating, formatPrice } from './Rating';

interface QuickViewModalProps {
  product: Product | null;
  inWishlist: boolean;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (id: number) => void;
}

export function QuickViewModal({
  product,
  inWishlist,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: QuickViewModalProps) {
  if (!product) return null;
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 shadow flex items-center justify-center text-slate-600 hover:bg-white"
          aria-label="Закрыть"
        >
          <X size={18} />
        </button>

        <div className="md:w-1/2 aspect-square md:aspect-auto bg-slate-100 relative">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          {discount > 0 && (
            <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-2.5 py-1.5 rounded-md">
              −{discount}%
            </span>
          )}
        </div>

        <div className="md:w-1/2 p-6 flex flex-col overflow-y-auto">
          <span className="inline-flex w-fit text-emerald-700 bg-emerald-50 text-xs font-semibold px-2.5 py-1 rounded-md">
            {product.categoryLabel}
          </span>
          <h2 className="mt-3 text-xl font-bold text-slate-900 leading-snug">
            {product.title}
          </h2>
          <div className="mt-2">
            <Rating rating={product.rating} reviews={product.reviews} size={16} />
          </div>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            {product.description}
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm">
            <span
              className={`inline-flex items-center gap-1.5 font-medium ${
                product.inStock ? 'text-emerald-600' : 'text-slate-400'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  product.inStock ? 'bg-emerald-500' : 'bg-slate-300'
                }`}
              />
              {product.inStock ? 'В наличии' : 'Нет в наличии'}
            </span>
          </div>

          <div className="mt-5 flex items-end gap-2">
            <span className="text-2xl font-bold text-slate-900">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-base text-slate-400 line-through mb-1">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          <div className="mt-6 flex gap-2.5">
            <button
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 transition shadow-sm"
            >
              <ShoppingBag size={18} />
              В корзину
            </button>
            <button
              onClick={() => onToggleWishlist(product.id)}
              className={`w-12 h-12 rounded-xl border flex items-center justify-center transition ${
                inWishlist
                  ? 'bg-amber-500 border-amber-500 text-white'
                  : 'border-slate-200 text-slate-600 hover:border-amber-400 hover:text-amber-500'
              }`}
              aria-label="В избранное"
            >
              <Heart size={20} className={inWishlist ? 'fill-white' : ''} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
