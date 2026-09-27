import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { CartItem } from '@/data/types';
import { formatPrice } from './Rating';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  total: number;
  onClose: () => void;
}

export function CheckoutModal({ open, items, total, onClose }: CheckoutModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '' });

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition"
          aria-label="Закрыть"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={36} className="text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Заказ оформлен!</h2>
            <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto">
              Спасибо за заказ. Мы свяжемся с вами по указанному телефону в течение
              15 минут для подтверждения.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 transition"
            >
              Отлично
            </button>
          </div>
        ) : (
          <div className="p-6">
            <h2 className="text-xl font-bold text-slate-900">Оформление заказа</h2>
            <p className="text-sm text-slate-500 mt-1">
              Заполните контактные данные для доставки
            </p>

            <div className="mt-5 space-y-3">
              <Field
                label="Имя"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                placeholder="Иван"
              />
              <Field
                label="Телефон"
                value={form.phone}
                onChange={(v) => setForm({ ...form, phone: v })}
                placeholder="+7 (900) 123-45-67"
                type="tel"
              />
              <Field
                label="Адрес доставки"
                value={form.address}
                onChange={(v) => setForm({ ...form, address: v })}
                placeholder="Город, улица, дом, квартира"
              />
            </div>

            <div className="mt-5 bg-slate-50 rounded-xl p-4 space-y-2">
              <h3 className="text-xs font-semibold text-slate-500 uppercase">
                Ваш заказ
              </h3>
              {items.map((i) => (
                <div key={i.product.id} className="flex justify-between text-sm">
                  <span className="text-slate-700 truncate pr-2">
                    {i.product.title} × {i.quantity}
                  </span>
                  <span className="text-slate-900 font-medium shrink-0">
                    {formatPrice(i.product.price * i.quantity)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between text-base font-bold text-slate-900 pt-2 border-t border-slate-200">
                <span>Итого</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button
              onClick={() => setSubmitted(true)}
              disabled={!form.name || !form.phone || !form.address}
              className="mt-5 w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3.5 transition shadow-sm"
            >
              Подтвердить заказ
            </button>
            <p className="text-[11px] text-slate-400 text-center mt-3">
              Нажимая кнопку, вы соглашаетесь с условиями обработки персональных данных
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-slate-600">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-lg border border-slate-200 text-sm px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
      />
    </label>
  );
}
