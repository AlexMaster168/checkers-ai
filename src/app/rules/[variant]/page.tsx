'use client';

import { use, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import RulesDisplay from '@/components/RulesDisplay';
import { VARIANTS } from '@/lib/game/variants';
import { VariantId } from '@/lib/game/types';

function RulesContent({ variantId }: { variantId: VariantId }) {
  const router = useRouter();
  const config = VARIANTS[variantId];

  if (!config) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Вариант не найден</h1>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-purple-600 rounded-xl hover:bg-purple-700 transition-colors"
          >
            На главную
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

      <div className="relative z-10">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 border-b border-white/10"
        >
          <div className="container mx-auto flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="text-white/70 hover:text-white transition-colors flex items-center gap-2"
            >
              <span>←</span>
              <span className="text-xl">♟️</span>
              <span className="font-bold hidden sm:inline">Шашки Мастер</span>
            </button>
          </div>
        </motion.header>

        <main className="container mx-auto px-4 py-8 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 sm:p-12 shadow-2xl"
          >
            <RulesDisplay config={config} />

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => router.push(`/game/${variantId}?mode=ai`)}
                className="flex-1 py-3 px-6 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-indigo-700 transition-all shadow-lg"
              >
                🤖 Играть против AI
              </button>
              <button
                onClick={() => router.push(`/game/${variantId}?mode=pvp`)}
                className="flex-1 py-3 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all shadow-lg"
              >
                👥 Два игрока
              </button>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}

export default function RulesPage({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const resolvedParams = use(params);
  const variantId = resolvedParams.variant as VariantId;

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
          <div className="text-white text-xl">Загрузка...</div>
        </div>
      }
    >
      <RulesContent variantId={variantId} />
    </Suspense>
  );
}
