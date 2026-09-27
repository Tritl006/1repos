import { ArrowRight, BadgeCheck, Sparkles, Truck } from 'lucide-react';
import { HERO_IMAGE } from '@/data/catalog';

interface HeroProps {
  onOpenCatalog: () => void;
}

const BADGES = [
  { icon: Truck, label: 'Быстрая доставка' },
  { icon: BadgeCheck, label: 'Гарантия качества' },
  { icon: Sparkles, label: 'Подбор снастей от ИИ' },
];

export function Hero({ onOpenCatalog }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-slate-900">
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Рыбак на реке"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-24 md:py-28">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold px-3 py-1.5 mb-5">
            <Sparkles size={14} /> Магазин №1 для рыболовов
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-[1.15] tracking-tight">
            Всё для успешной рыбалки:
            <span className="block text-emerald-400 mt-1">от крючка до эхолота</span>
          </h1>
          <p className="mt-5 text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
            Снасти, приманки, электроника и экипировка проверенных брендов.
            Подберём идеальный комплект под ваш водоём и сезон.
          </p>
          <button
            onClick={onOpenCatalog}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-6 py-3.5 text-sm sm:text-base shadow-lg shadow-emerald-900/40 hover:shadow-emerald-700/40 hover:gap-3 transition-all"
          >
            Перейти к каталогу
            <ArrowRight size={18} />
          </button>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            {BADGES.map((b) => (
              <div key={b.label} className="flex items-center gap-2 text-slate-200">
                <b.icon size={20} className="text-amber-400" />
                <span className="text-sm font-medium">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
