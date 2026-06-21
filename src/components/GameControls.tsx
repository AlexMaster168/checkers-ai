'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/lib/store/game';
import { VARIANTS } from '@/lib/game/variants';
import { useRouter } from 'next/navigation';

export default function GameControls() {
  const { variant, mode, winner, moveHistory, capturedLight, capturedDark, resetGame } =
    useGameStore();
  const config = VARIANTS[variant];
  const router = useRouter();

  return (
    <div className="w-full max-w-md space-y-4">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-xl border border-white/50">
        <h2 className="text-lg font-bold text-gray-800 mb-3">
          {config.nameRu}
        </h2>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="bg-amber-50 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-amber-600">{capturedLight}</div>
            <div className="text-gray-500">Белые съедены</div>
          </div>
          <div className="bg-gray-100 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-gray-600">{capturedDark}</div>
            <div className="text-gray-500">Чёрные съедены</div>
          </div>
        </div>
      </div>

      {winner && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-yellow-400 to-amber-500 rounded-2xl p-6 text-center shadow-xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="text-4xl mb-2"
          >
            🏆
          </motion.div>
          <h3 className="text-xl font-bold text-white">
            {winner === 'light' ? 'Белые' : 'Чёрные'} победили!
          </h3>
          <p className="text-white/80 text-sm mt-1">
            {mode === 'ai'
              ? winner === 'light'
                ? 'Вы победили AI!'
                : 'AI победил!'
              : `Игрок ${winner === 'light' ? 'Белых' : 'Чёрных'} победил`}
          </p>
        </motion.div>
      )}

      <div className="space-y-2">
        <button
          onClick={resetGame}
          className="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
        >
          🔄 Новая игра
        </button>
        <button
          onClick={() => router.push('/')}
          className="w-full py-3 px-4 bg-white/80 text-gray-700 rounded-xl font-semibold hover:bg-white transition-all border border-gray-200"
        >
          ← К выбору варианта
        </button>
      </div>

      <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/50">
        <h3 className="font-bold text-gray-800 mb-2">📜 Правила</h3>
        <div className="text-sm text-gray-600 space-y-1">
          <p>
            <span className="font-medium">Доска:</span> {config.boardSize}x{config.boardSize}
          </p>
          <p>
            <span className="font-medium">Шашек:</span> {config.piecesPerPlayer} у каждого
          </p>
          <p>
            <span className="font-medium">Дамки:</span>{' '}
            {config.flyingKings ? 'Летающие' : 'Обычные (1 шаг)'}
          </p>
          <p>
            <span className="font-medium">Взятие:</span>{' '}
            {config.mandatoryCaptures ? 'Обязательное' : 'Необязательное'}
          </p>
          <p>
            <span className="font-medium">Бить назад:</span>{' '}
            {config.backwardCapturesRegular
              ? config.backwardCapturesKing
                ? 'Шашки и дамки'
                : 'Только шашки'
              : config.backwardCapturesKing
                ? 'Только дамки'
                : 'Нельзя'}
          </p>
          <p>
            <span className="font-medium">Движение:</span>{' '}
            {config.orthogonalMovement ? 'Ортогональное' : 'Диагональное'}
          </p>
        </div>
      </div>

      {moveHistory.length > 0 && (
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/50 max-h-40 overflow-y-auto">
          <h3 className="font-bold text-gray-800 mb-2 text-sm">
            История ходов ({moveHistory.length})
          </h3>
          <div className="space-y-1 text-xs font-mono">
            {moveHistory.map((move, idx) => (
              <div key={idx} className="flex items-center gap-2 text-gray-600">
                <span className="w-6 text-right text-gray-400">{idx + 1}.</span>
                <span>
                  {String.fromCharCode(97 + move.from.col)}{move.from.row + 1}
                  {' → '}
                  {String.fromCharCode(97 + move.to.col)}{move.to.row + 1}
                </span>
                {move.captures.length > 0 && (
                  <span className="text-red-500">×{move.captures.length}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
