'use client';

import { useEffect, Suspense, useRef } from 'react';
import { useSearchParams, useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Board from '@/components/Board';
import GameControls from '@/components/GameControls';
import { useGameStore } from '@/lib/store/game';
import { VariantId, GameMode } from '@/lib/game/types';
import { VARIANTS } from '@/lib/game/variants';

function useAiAutoMove() {
  const mode = useGameStore((s) => s.mode);
  const currentPlayer = useGameStore((s) => s.currentPlayer);
  const isThinking = useGameStore((s) => s.isThinking);
  const winner = useGameStore((s) => s.winner);
  const aiMove = useGameStore((s) => s.aiMove);

  useEffect(() => {
    if (mode === 'ai' && currentPlayer === 'dark' && !isThinking && !winner) {
      aiMove();
    }
  }, [mode, currentPlayer, isThinking, winner, aiMove]);
}

function GameContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const params = useParams();
  const initGame = useGameStore((s) => s.initGame);
  const board = useGameStore((s) => s.board);
  const inited = useRef(false);

  useAiAutoMove();

  const variantId = (params.variant as VariantId) || 'russian';
  const mode = (searchParams.get('mode') as GameMode) || 'ai';

  useEffect(() => {
    if (inited.current) return;
    if (variantId && VARIANTS[variantId]) {
      initGame(variantId, mode);
      inited.current = true;
    }
  }, [variantId, mode, initGame]);

  useEffect(() => {
    if (board.length === 0 && variantId && VARIANTS[variantId]) {
      initGame(variantId, mode);
    }
  }, [board.length, variantId, mode, initGame]);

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
            <div className="text-white/50 text-sm">
              {VARIANTS[variantId]?.nameRu} • {mode === 'ai' ? 'Против AI' : '2 игрока'}
            </div>
          </div>
        </motion.header>

        <main className="container mx-auto px-4 py-8">
          {board.length > 0 ? (
            <div className="flex flex-col lg:flex-row items-start justify-center gap-8">
              <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <Board />
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="w-full lg:w-80">
                <GameControls />
              </motion.div>
            </div>
          ) : (
            <div className="text-center text-white/50 py-20">Загрузка доски...</div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function GamePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Загрузка...</div>
      </div>
    }>
      <GameContent />
    </Suspense>
  );
}
