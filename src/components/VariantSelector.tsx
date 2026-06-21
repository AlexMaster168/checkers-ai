'use client';

import { motion } from 'framer-motion';
import { VariantId } from '@/lib/game/types';
import { getAllVariants } from '@/lib/game/variants';

interface VariantSelectorProps {
  onSelect: (variant: VariantId) => void;
}

const flagEmoji: Record<VariantId, string> = {
  russian: '🇷🇺',
  english: '🇬🇧',
  italian: '🇮🇹',
  brazilian: '🇧🇷',
  turkish: '🇹🇷',
  canadian: '🇨🇦',
  international: '🌍',
  spanish: '🇪🇸',
};

const colorSchemes: Record<
  VariantId,
  { from: string; to: string; accent: string }
> = {
  russian: { from: 'from-blue-600', to: 'to-red-600', accent: 'bg-red-500' },
  english: { from: 'from-red-600', to: 'to-blue-700', accent: 'bg-blue-600' },
  italian: { from: 'from-green-600', to: 'to-red-600', accent: 'bg-green-500' },
  brazilian: {
    from: 'from-yellow-500',
    to: 'to-green-600',
    accent: 'bg-yellow-500',
  },
  turkish: { from: 'from-red-600', to: 'to-red-800', accent: 'bg-red-600' },
  canadian: {
    from: 'from-red-500',
    to: 'to-red-700',
    accent: 'bg-red-500',
  },
  international: {
    from: 'from-blue-500',
    to: 'to-purple-600',
    accent: 'bg-purple-500',
  },
  spanish: {
    from: 'from-red-500',
    to: 'to-yellow-500',
    accent: 'bg-red-500',
  },
};

export default function VariantSelector({ onSelect }: VariantSelectorProps) {
  const variants = getAllVariants();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {variants.map((variant, idx) => (
        <motion.button
          key={variant.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          onClick={() => onSelect(variant.id)}
          className={`
            relative overflow-hidden rounded-2xl p-6 text-left
            bg-gradient-to-br ${colorSchemes[variant.id].from} ${colorSchemes[variant.id].to}
            text-white shadow-xl hover:shadow-2xl
            transition-all duration-300 hover:scale-[1.02]
            group
          `}
        >
          <div className="absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 opacity-20 group-hover:opacity-30 transition-opacity">
            <div className="text-8xl">{flagEmoji[variant.id]}</div>
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{flagEmoji[variant.id]}</span>
              <div>
                <h3 className="text-xl font-bold">{variant.nameRu}</h3>
                <p className="text-sm opacity-80">{variant.name} • {variant.boardSize}x{variant.boardSize}</p>
              </div>
            </div>

            <p className="text-sm opacity-90 mb-3 line-clamp-2">
              {variant.description}
            </p>

            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 rounded-full bg-white/20 text-xs font-medium">
                {variant.piecesPerPlayer} шашек
              </span>
              {variant.flyingKings && (
                <span className="px-2 py-1 rounded-full bg-white/20 text-xs font-medium">
                  Летающие дамки
                </span>
              )}
              {variant.orthogonalMovement && (
                <span className="px-2 py-1 rounded-full bg-white/20 text-xs font-medium">
                  Ортогональное
                </span>
              )}
              {variant.mandatoryCaptures && (
                <span className="px-2 py-1 rounded-full bg-white/20 text-xs font-medium">
                  Обязательное взятие
                </span>
              )}
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
        </motion.button>
      ))}
    </div>
  );
}
