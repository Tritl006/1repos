import { useState } from 'react';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X, Truck } from 'lucide-react';
import type { CartItem } from '@/data/types';
import { PROMO_CODES } from '@/data/catalog';
import { formatPrice } from './Rating';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  promo: string;
  discount: number;
  onClose: () => void;
  onQty: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  onApplyPromo: (code: string) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  promo,
  discount,
  onClose,
  onQty,
  onRemove,
  onApplyPromo,
  onCheckout,
}: CartDrawerProps) {
  const [code, setCode] = useState('');
  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const discountAmount = Math.round(subtotal * discount);
  const total = subtotal - discountAmount;

  return (
    <div
      className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-slate-950/50 backdrop-blur-sm transition-opacity ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      <div
        className={`absolute right-0 top-0 bottom-0 w-full max-w-md bg-slate-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-emerald-400" />
            <h2 className="font-bold text-lg">Корзина</h2>
            <span className="text-sm text-slate-400">
              ({items.reduce((s, i) => s + i.quantity, 0)})
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 transition"
            aria-label="Закрыть"
          >
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center mb-4">
              <ShoppingBag size={32} className="text-slate-400" />
            </div>
            <h3 className="font-semibold text-slate-700">Корзина пуста</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-xs">
              Добавьте товары из каталога, чтобы оформить заказ.
            </p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3 bg-white rounded-xl border border-slate-100 p-3"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-20 h-20 rounded-lg object-cover bg-slate-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-slate-900 line-clamp-2 leading-snug">
                      {item.product.title}
                    </h4>
                    <div className="text-emerald-700 font-bold text-sm mt-1">
                      {formatPrice(item.product.price)}
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-slate-200 rounded-lg">
                        <button
                          onClick={() => onQty(item.product.id, -1)}
                          className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-emerald-600 transition"
                          aria-label="Уменьшить"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onQty(item.product.id, 1)}
                          className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-emerald-600 transition"
                          aria-label="Увеличить"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => onRemove(item.product.id)}
                        className="text-slate-400 hover:text-red-500 transition p-1"
                        aria-label="Удалить"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 bg-white px-5 py-4 space-y-3">
              {/* Promo */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Промокод"
                    className="w-full rounded-lg border border-slate-200 text-sm pl-9 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <button
                  onClick={() => onApplyPromo(code.trim())}
                  className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition"
                >
                  Применить
                </button>
              </div>
              {promo && discount > 0 && (
                <p className="text-xs text-emerald-600 -mt-1">
                  Промокод «{promo}» применён — скидка {Math.round(discount * 100)}%
                </p>
              )}

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Truck size={14} className="text-emerald-600" />
                Бесплатная доставка от 5 000 ₽
              </div>

              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Сумма</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Скидка</span>
                    <span>−{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-slate-900 pt-1 border-t border-slate-100">
                  <span>Итого</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <button
                onClick={onCheckout}
                className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3.5 transition shadow-sm"
              >
                Оформить заказ
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
