import { Star } from 'lucide-react';

interface RatingProps {
  rating: number;
  reviews: number;
  size?: number;
}

export function Rating({ rating, reviews, size = 14 }: RatingProps) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i < full;
          const isHalf = i === full && half;
          return (
            <Star
              key={i}
              size={size}
              className={
                filled || isHalf
                  ? 'fill-amber-400 text-amber-400'
                  : 'fill-slate-200 text-slate-200'
              }
            />
          );
        })}
      </div>
      <span className="text-xs font-medium text-slate-600">{rating.toFixed(1)}</span>
      <span className="text-xs text-slate-400">({reviews})</span>
    </div>
  );
}

export function formatPrice(value: number): string {
  return value.toLocaleString('ru-RU') + ' ₽';
}
