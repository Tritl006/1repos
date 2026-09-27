import { SlidersHorizontal, X } from 'lucide-react';
import {
  CATEGORIES,
  FISHING_TYPES,
  PRICE_MAX,
  PRICE_MIN,
  SORT_OPTIONS,
} from '@/data/catalog';
import type { CategoryId, FishingType, SortOption } from '@/data/types';

interface FiltersState {
  categories: CategoryId[];
  fishingTypes: FishingType[];
  priceMax: number;
  sort: SortOption;
}

interface SidebarProps {
  filters: FiltersState;
  onChange: (f: Partial<FiltersState>) => void;
  onReset: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  filters,
  onChange,
  onReset,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const toggleCategory = (id: CategoryId) => {
    const has = filters.categories.includes(id);
    onChange({
      categories: has
        ? filters.categories.filter((c) => c !== id)
        : [...filters.categories, id],
    });
  };

  const toggleFishingType = (id: FishingType) => {
    const has = filters.fishingTypes.includes(id);
    onChange({
      fishingTypes: has
        ? filters.fishingTypes.filter((t) => t !== id)
        : [...filters.fishingTypes, id],
    });
  };

  const content = (
    <div className="space-y-7">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-wide">
          <SlidersHorizontal size={16} className="text-emerald-600" />
          Фильтры
        </h3>
        <button
          onClick={onReset}
          className="text-xs text-slate-500 hover:text-emerald-600 transition"
        >
          Сбросить
        </button>
      </div>

      {/* Categories */}
      <div>
        <h4 className="text-xs font-semibold text-slate-500 uppercase mb-3">Категории</h4>
        <div className="space-y-1.5">
          {CATEGORIES.map((c) => {
            const checked = filters.categories.includes(c.id);
            return (
              <label
                key={c.id}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                <span
                  className={`w-4 h-4 rounded border flex items-center justify-center transition ${
                    checked
                      ? 'bg-emerald-500 border-emerald-500'
                      : 'border-slate-300 group-hover:border-emerald-400'
                  }`}
                >
                  {checked && (
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 6l3 3 5-6"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleCategory(c.id)}
                  className="sr-only"
                />
                <span className="text-sm text-slate-700 group-hover:text-slate-900">
                  {c.name}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div>
        <h4 className="text-xs font-semibold text-slate-500 uppercase mb-3">Цена</h4>
        <div className="flex items-center justify-between text-sm text-slate-700 mb-2">
          <span>{PRICE_MIN.toLocaleString('ru-RU')} ₽</span>
          <span className="font-semibold text-emerald-700">
            до {filters.priceMax.toLocaleString('ru-RU')} ₽
          </span>
        </div>
        <input
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={500}
          value={filters.priceMax}
          onChange={(e) => onChange({ priceMax: Number(e.target.value) })}
          className="w-full accent-emerald-600 cursor-pointer"
        />
      </div>

      {/* Fishing type */}
      <div>
        <h4 className="text-xs font-semibold text-slate-500 uppercase mb-3">
          Тип рыбалки
        </h4>
        <div className="flex flex-wrap gap-2">
          {FISHING_TYPES.map((t) => {
            const active = filters.fishingTypes.includes(t.id);
            return (
              <button
                key={t.id}
                onClick={() => toggleFishingType(t.id)}
                className={`px-3 py-1.5 rounded-lg text-sm border transition ${
                  active
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-400 hover:text-emerald-700'
                }`}
              >
                {t.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sort */}
      <div>
        <h4 className="text-xs font-semibold text-slate-500 uppercase mb-3">
          Сортировка
        </h4>
        <div className="space-y-1.5">
          {SORT_OPTIONS.map((s) => (
            <label
              key={s.id}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <span
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition ${
                  filters.sort === s.id
                    ? 'border-emerald-500'
                    : 'border-slate-300 group-hover:border-emerald-400'
                }`}
              >
                {filters.sort === s.id && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                )}
              </span>
              <input
                type="radio"
                checked={filters.sort === s.id}
                onChange={() => onChange({ sort: s.id })}
                className="sr-only"
              />
              <span className="text-sm text-slate-700 group-hover:text-slate-900">
                {s.name}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-36 bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          {content}
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-2xl p-5 overflow-y-auto">
            <div className="flex justify-end mb-2">
              <button
                onClick={onCloseMobile}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>
            {content}
          </div>
        </div>
      )}
    </>
  );
}
