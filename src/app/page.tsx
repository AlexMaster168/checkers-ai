'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import VariantSelector from '@/components/VariantSelector';
import { VariantId } from '@/lib/game/types';

export default function Home() {
  const router = useRouter();
  const [selectedVariant, setSelectedVariant] = useState<VariantId | null>(null);
  const [showModes, setShowModes] = useState(false);

  const handleVariantSelect = (variant: VariantId) => {
    setSelectedVariant(variant);
    setShowModes(true);
  };

  const handleModeSelect = (mode: 'ai' | 'pvp') => {
    if (selectedVariant) {
      router.push(`/game/${selectedVariant}?mode=${mode}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

      <div className="relative z-10 container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="text-7xl mb-4"
          >
            ♟️
          </motion.div>
          <h1 className="text-5xl sm:text-6xl font-black text-white mb-3 tracking-tight">
            Шашки
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
              {' '}Мастер
            </span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            7 мировых вариантов шашек с ИИ и правилами для каждого.
            Выберите вариант и начните игру!
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {!showModes ? (
            <>
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-bold text-white mb-6 text-center"
              >
                Выберите вариант шашек
              </motion.h2>
              <VariantSelector onSelect={handleVariantSelect} />
            </>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="max-w-md mx-auto"
              >
                <h2 className="text-2xl font-bold text-white mb-6 text-center">
                  Режим игры
                </h2>
                <div className="space-y-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleModeSelect('ai')}
                    className="w-full p-6 bg-gradient-to-r from-purple-600 to-indigo-700 rounded-2xl text-white text-left shadow-xl hover:shadow-2xl transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">🤖</div>
                      <div>
                        <h3 className="text-xl font-bold">Против AI</h3>
                        <p className="text-purple-200 text-sm">
                          Alpha-Beta с глубиной 6-8. Сильный противник!
                        </p>
                      </div>
                    </div>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleModeSelect('pvp')}
                    className="w-full p-6 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl text-white text-left shadow-xl hover:shadow-2xl transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">👥</div>
                      <div>
                        <h3 className="text-xl font-bold">Два игрока</h3>
                        <p className="text-emerald-200 text-sm">
                          Играйте с другом за одним экраном
                        </p>
                      </div>
                    </div>
                  </motion.button>

                  <button
                    onClick={() => {
                      setShowModes(false);
                      setSelectedVariant(null);
                    }}
                    className="w-full py-3 text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    ← Назад к выбору варианта
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-16 text-gray-500 text-sm"
        >
          Next.js + TypeScript • PostgreSQL + Drizzle • Hono • Framer Motion
        </motion.div>
      </div>
    </div>
  );
}
