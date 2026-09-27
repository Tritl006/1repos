import { useState } from 'react';
import {
  Anchor,
  ChevronDown,
  Heart,
  Menu,
  MapPin,
  Phone,
  Truck,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { CATEGORIES } from '@/data/catalog';
import type { CategoryId } from '@/data/types';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  search: string;
  onSearch: (v: string) => void;
  onCategorySelect: (id: CategoryId | 'all') => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenCatalog: () => void;
  activeCategory: CategoryId | 'all';
}

export function Header({
  cartCount,
  wishlistCount,
  search,
  onSearch,
  onCategorySelect,
  onOpenCart,
  onOpenWishlist,
  onOpenCatalog,
  activeCategory,
}: HeaderProps) {
  const [catOpen, setCatOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      {/* Top bar */}
      <div className="bg-slate-950 text-slate-300 text-xs">
        <div className="mx-auto max-w-7xl px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Phone size={12} className="text-emerald-400" />
              8 (800) 555-35-35
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <MapPin size={12} className="text-emerald-400" />
              Москва, ул. Рыбацкая, 12
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-400">
            <Truck size={12} />
            <span className="text-slate-300">Доставка по всей России — завтра у вас</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-slate-900 border-b border-slate-800 shadow-lg">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3 md:gap-6">
          {/* Logo */}
          <button
            onClick={() => onCategorySelect('all')}
            className="flex items-center gap-2 shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-900/40">
              <Anchor size={22} className="text-white" />
            </div>
            <div className="text-left">
              <div className="text-white font-extrabold text-lg leading-none tracking-tight">
                Клёв<span className="text-emerald-400">Tech</span>
              </div>
              <div className="text-[10px] text-slate-400 leading-none mt-0.5">
                магазин рыболова
              </div>
            </div>
          </button>

          {/* Search (desktop) */}
          <div className="hidden md:flex flex-1 relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Поиск по каталогу: спиннинг, эхолот, воблер…"
              className="w-full rounded-xl bg-slate-800 border border-slate-700 text-slate-100 placeholder:text-slate-500 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
            />
          </div>

          {/* Category dropdown (desktop) */}
          <div
            className="hidden lg:block relative"
            onMouseEnter={() => setCatOpen(true)}
            onMouseLeave={() => setCatOpen(false)}
          >
            <button className="flex items-center gap-1.5 text-slate-200 text-sm font-medium px-3 py-2 rounded-lg hover:bg-slate-800 transition">
              Каталог
              <ChevronDown size={16} className={catOpen ? 'rotate-180 transition' : 'transition'} />
            </button>
            {catOpen && (
              <div className="absolute top-full left-0 pt-1 w-64 z-50">
                <div className="rounded-xl bg-white shadow-2xl border border-slate-100 py-2 overflow-hidden">
                  <button
                    onClick={() => {
                      onCategorySelect('all');
                      setCatOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 transition ${
                      activeCategory === 'all'
                        ? 'text-emerald-600 font-semibold'
                        : 'text-slate-700'
                    }`}
                  >
                    Все товары
                  </button>
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        onCategorySelect(c.id);
                        setCatOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 transition ${
                        activeCategory === c.id
                          ? 'text-emerald-600 font-semibold'
                          : 'text-slate-700'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2 ml-auto">
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 rounded-lg text-slate-200 hover:bg-slate-800 transition"
              aria-label="Избранное"
            >
              <Heart size={22} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-amber-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-lg text-slate-200 hover:bg-slate-800 transition"
              aria-label="Корзина"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-emerald-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2.5 rounded-lg text-slate-200 hover:bg-slate-800 transition"
              aria-label="Меню"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile search + menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-800 px-4 py-3 space-y-3 bg-slate-900">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Поиск по каталогу…"
                className="w-full rounded-xl bg-slate-800 border border-slate-700 text-slate-100 placeholder:text-slate-500 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div className="grid grid-cols-1 gap-1">
              <button
                onClick={() => {
                  onCategorySelect('all');
                  setMobileOpen(false);
                }}
                className={`text-left px-3 py-2 rounded-lg text-sm ${
                  activeCategory === 'all'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-200 hover:bg-slate-800'
                }`}
              >
                Все товары
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    onCategorySelect(c.id);
                    setMobileOpen(false);
                  }}
                  className={`text-left px-3 py-2 rounded-lg text-sm ${
                    activeCategory === c.id
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
