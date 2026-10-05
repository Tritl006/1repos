import { useMemo, useState } from 'react';
import { Bot, Fish, Sparkles, Waves } from 'lucide-react';
import {
  AI_FISH,
  AI_SEASON,
  AI_WATER,
} from '@/data/catalog';
import type { Product } from '@/data/types';
import { formatPrice } from './Rating';

interface AiAssistantProps {
  onAddToCart: (p: Product) => void;
  products: Product[];
}

const FISH_LABELS: Record<string, string> = {
  pike: 'щуки',
  perch: 'окуня',
  carp: 'карпа',
  zander: 'судака',
};
const SEASON_LABELS: Record<string, string> = {
  summer: 'летом',
  autumn: 'осенью',
  spring: 'весной',
  winter: 'зимой',
};
const WATER_LABELS: Record<string, string> = {
  river: 'на реке с течением',
  still: 'на озере со стоячей водой',
};

// Simple recommendation engine: score products by suitability
function recommend(
  fish: string,
  season: string,
  water: string,
  products: Product[],
): { products: Product[]; note: string } {
  const note = `Идеально подходит для ловли ${FISH_LABELS[fish]} ${SEASON_LABELS[season]} ${WATER_LABELS[water]}`;

  const scored = products.map((p) => {
    let score = 0;
    if (water === 'river' && p.fishingTypes.includes('river')) score += 3;
    if (water === 'still' && p.fishingTypes.includes('lake')) score += 3;
    if (season === 'winter' && p.fishingTypes.includes('winter')) score += 2;

    // Pike / perch / zander → predator gear
    if (fish === 'pike' || fish === 'zander') {
      if (p.category === 'lures') score += 4;
      if (p.category === 'spinning') score += 3;
      if (p.category === 'reels') score += 2;
    }
    if (fish === 'perch') {
      if (p.category === 'lures') score += 4;
      if (p.category === 'spinning') score += 2;
    }
    // Carp → bait + bottom
    if (fish === 'carp') {
      if (p.category === 'bait') score += 5;
      if (p.category === 'spinning') score += 2;
    }
    // Electronics always helpful
    if (p.category === 'electronics') score += 1;
    // Winter bonus for clothing
    if (season === 'winter' && p.category === 'clothing') score += 3;

    score += p.popular / 100;
    return { p, score };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((s) => s.p);

  return { products: scored, note };
}

export function AiAssistant({ onAddToCart, products }: AiAssistantProps) {
  const [fish, setFish] = useState<string | null>(null);
  const [season, setSeason] = useState<string | null>(null);
  const [water, setWater] = useState<string | null>(null);
  const [result, setResult] = useState<{ products: Product[]; note: string } | null>(
    null,
  );
  const [loading, setLoading] = useState(false);

  const canSubmit = fish && season && water;

  const handlePick = () => {
    if (!canSubmit) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(recommend(fish!, season!, water!, products));
      setLoading(false);
    }, 900);
  };

  const reset = () => {
    setFish(null);
    setSeason(null);
    setWater(null);
    setResult(null);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-6 sm:p-10 shadow-xl">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -left-10 -bottom-10 w-48 h-48 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold px-3 py-1.5">
              <Sparkles size={14} /> ИИ-Помощник Рыболова
            </span>
            <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Умный подбор снастей
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-md leading-relaxed">
              Подберём идеальный комплект снастей под вид рыбы, сезон и тип водоёма.
              ИИ учтёт повадки рыбы и условия ловли.
            </p>

            <div className="mt-7 space-y-5">
              <Step
                icon={<Fish size={16} />}
                title="1. Выберите рыбу"
              >
                <ChoiceGroup
                  options={AI_FISH}
                  value={fish}
                  onChange={setFish}
                />
              </Step>
              <Step icon={<Sparkles size={16} />} title="2. Сезон">
                <ChoiceGroup
                  options={AI_SEASON}
                  value={season}
                  onChange={setSeason}
                />
              </Step>
              <Step icon={<Waves size={16} />} title="3. Тип водоёма">
                <ChoiceGroup
                  options={AI_WATER}
                  value={water}
                  onChange={setWater}
                />
              </Step>

              <div className="flex gap-3 pt-1">
                <button
                  onClick={handlePick}
                  disabled={!canSubmit || loading}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-700 disabled:text-slate-400 text-white font-semibold px-6 py-3 transition shadow-lg shadow-emerald-900/40"
                >
                  <Bot size={18} />
                  {loading ? 'Подбираем…' : 'Подобрать комплект'}
                </button>
                {(result || fish || season || water) && (
                  <button
                    onClick={reset}
                    className="rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 px-4 py-3 text-sm transition"
                  >
                    Сбросить
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:sticky lg:top-36">
            {!result && !loading && (
              <div className="rounded-2xl bg-slate-800/50 border border-slate-700/50 p-8 text-center min-h-[280px] flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 flex items-center justify-center mb-4">
                  <Bot size={30} className="text-emerald-400" />
                </div>
                <p className="text-slate-300 font-medium">
                  Заполните параметры слева
                </p>
                <p className="text-slate-500 text-sm mt-1 max-w-xs">
                  ИИ подберёт 3 оптимальных товара с пояснением
                </p>
              </div>
            )}

            {loading && (
              <div className="rounded-2xl bg-slate-800/50 border border-slate-700/50 p-8 text-center min-h-[280px] flex flex-col items-center justify-center">
                <div className="w-12 h-12 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-slate-300 text-sm">
                  Анализируем условия ловли…
                </p>
              </div>
            )}

            {result && (
              <div className="space-y-3">
                <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/30 px-4 py-3 text-emerald-200 text-sm">
                  {result.note}
                </div>
                {result.products.map((p) => (
                  <div
                    key={p.id}
                    className="flex gap-3 rounded-2xl bg-slate-800/60 border border-slate-700/50 p-3"
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-20 h-20 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-white line-clamp-2 leading-snug">
                        {p.title}
                      </h4>
                      <span className="text-xs text-emerald-400 mt-1 block">
                        {formatPrice(p.price)}
                      </span>
                      <button
                        onClick={() => onAddToCart(p)}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3 py-1.5 transition"
                      >
                        В корзину
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-200 mb-2.5">
        <span className="text-emerald-400">{icon}</span>
        {title}
      </h3>
      {children}
    </div>
  );
}

function ChoiceGroup({
  options,
  value,
  onChange,
}: {
  options: { id: string; name: string }[];
  value: string | null;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          className={`px-4 py-2 rounded-lg text-sm border transition ${
            value === o.id
              ? 'bg-emerald-500 border-emerald-500 text-white'
              : 'bg-slate-800/50 border-slate-700 text-slate-300 hover:border-emerald-500/50 hover:text-white'
          }`}
        >
          {o.name}
        </button>
      ))}
    </div>
  );
}
