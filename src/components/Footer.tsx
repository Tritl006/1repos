import { Facebook, Instagram, Send, ShieldCheck, Youtube } from 'lucide-react';
import { CATEGORIES } from '@/data/catalog';
import type { CategoryId } from '@/data/types';

interface FooterProps {
  onCategorySelect: (id: CategoryId | 'all') => void;
  onAdminAccess: () => void;
}

export function Footer({ onCategorySelect, onAdminAccess }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-400 mt-16">
      <div className="mx-auto max-w-7xl px-4 py-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center">
              <span className="text-white font-bold">К</span>
            </div>
            <div className="text-white font-extrabold text-lg">
              Клёв<span className="text-emerald-400">Tech</span>
            </div>
          </div>
          <p className="text-sm leading-relaxed">
            Магазин снастей и экипировки для рыболовов. Всё для успешной рыбалки
            в одном месте.
          </p>
          <div className="flex gap-2 mt-4">
            {[Instagram, Youtube, Send, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-600 flex items-center justify-center text-slate-300 hover:text-white transition"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Каталог</h4>
          <ul className="space-y-2 text-sm">
            {CATEGORIES.slice(0, 4).map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => onCategorySelect(c.id)}
                  className="hover:text-emerald-400 transition"
                >
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Информация</h4>
          <ul className="space-y-2 text-sm">
            {['О магазине', 'Доставка и оплата', 'Гарантия', 'Контакты'].map((x) => (
              <li key={x}>
                <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-emerald-400 transition">
                  {x}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Контакты</h4>
          <ul className="space-y-2 text-sm">
            <li>8 (800) 555-35-35</li>
            <li>г. Назрань ул. 12 А</li>
            <li>пн–вс: 9:00 – 21:00</li>
            <li>info@klevtech.ru</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-5 text-xs text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
          <span>© 2026 КлёвTech. Все права защищены.</span>
          <div className="flex items-center gap-4">
            <span>Сделано с любовью к рыбалке</span>
            <button
              onClick={onAdminAccess}
              className="inline-flex items-center gap-1 text-slate-500 hover:text-emerald-400 transition"
            >
              <ShieldCheck size={12} />
              Вход для администратора
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
