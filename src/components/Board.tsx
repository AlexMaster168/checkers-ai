'use client';

import { useState, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/lib/store/game';
import { VARIANTS } from '@/lib/game/variants';
import { getCell } from '@/lib/game/board';
import { Move } from '@/lib/game/types';

export default function Board() {
  const board = useGameStore((s) => s.board);
  const currentPlayer = useGameStore((s) => s.currentPlayer);
  const variant = useGameStore((s) => s.variant);
  const mode = useGameStore((s) => s.mode);
  const winner = useGameStore((s) => s.winner);
  const selectedPiece = useGameStore((s) => s.selectedPiece);
  const validMoves = useGameStore((s) => s.validMoves);
  const isThinking = useGameStore((s) => s.isThinking);
  const selectPiece = useGameStore((s) => s.selectPiece);
  const makePlayerMove = useGameStore((s) => s.makePlayerMove);

  const config = VARIANTS[variant];
  const size = config.boardSize;
  const [flipped, setFlipped] = useState(false);
  const [lastMove, setLastMove] = useState<Move | null>(null);

  const displayRows = useMemo(() => {
    const rows = [];
    for (let r = 0; r < size; r++) {
      const rowIdx = flipped ? size - 1 - r : r;
      rows.push({ rowIdx, cells: board[rowIdx] || [] });
    }
    return rows;
  }, [board, size, flipped]);

  const displayCols = useCallback((rowIdx: number) => {
    const cols = [];
    for (let c = 0; c < size; c++) {
      const colIdx = flipped ? size - 1 - c : c;
      cols.push({ colIdx, cell: board[rowIdx]?.[colIdx] ?? null });
    }
    return cols;
  }, [board, size, flipped]);

  const handleCellClick = useCallback(
    (row: number, col: number) => {
      if (winner || isThinking) return;
      if (mode === 'ai' && currentPlayer === 'dark') return;

      const pos = { row, col };
      const piece = getCell(board, pos);

      if (selectedPiece) {
        const move = validMoves.find(
          (m) => m.to.row === row && m.to.col === col
        );
        if (move) {
          setLastMove(move);
          makePlayerMove(move);
          return;
        }
        if (!piece || piece.color !== currentPlayer) {
          selectPiece(pos);
          return;
        }
      }

      if (piece && piece.color === currentPlayer) {
        selectPiece(pos);
      }
    },
    [board, currentPlayer, selectedPiece, validMoves, winner, isThinking, mode, selectPiece, makePlayerMove]
  );

  const isValidTarget = useCallback((row: number, col: number) => {
    return validMoves.some((m) => m.to.row === row && m.to.col === col);
  }, [validMoves]);

  const isSelected = useCallback((row: number, col: number) => {
    return selectedPiece !== null && selectedPiece.row === row && selectedPiece.col === col;
  }, [selectedPiece]);

  const isLastMoveCell = useCallback((row: number, col: number) => {
    if (!lastMove) return false;
    return (
      (lastMove.from.row === row && lastMove.from.col === col) ||
      (lastMove.to.row === row && lastMove.to.col === col)
    );
  }, [lastMove]);

  const cellSize = size === 10 ? 'w-11 h-11 sm:w-13 sm:h-13' : 'w-13 h-13 sm:w-15 sm:h-15';

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-4 mb-2">
        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
          currentPlayer === 'light' && !winner ? 'bg-amber-100 ring-2 ring-amber-400 shadow-lg' : 'bg-gray-100 opacity-60'
        }`}>
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 shadow-inner" />
          <span className="font-semibold text-gray-800">Белые{mode === 'ai' ? ' (Вы)' : ''}</span>
        </div>
        <div className="text-2xl font-bold text-gray-500">VS</div>
        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
          currentPlayer === 'dark' && !winner ? 'bg-gray-800 ring-2 ring-gray-500 shadow-lg text-white' : 'bg-gray-100 opacity-60'
        }`}>
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-gray-600 to-gray-900 shadow-inner" />
          <span className="font-semibold">Чёрные{mode === 'ai' ? ' (AI)' : ''}</span>
        </div>
      </div>

      <button
        onClick={() => setFlipped(!flipped)}
        className="px-4 py-1.5 text-sm bg-white/10 hover:bg-white/20 text-white/70 hover:text-white rounded-lg transition-all border border-white/10"
      >
        {flipped ? '↑ Белыми внизу' : '↓ Чёрными внизу'}
      </button>

      {isThinking && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-purple-600 font-medium"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full"
          />
          AI думает...
        </motion.div>
      )}

      <div
        className="relative p-3 rounded-2xl shadow-2xl"
        style={{ background: 'linear-gradient(135deg, #8B4513 0%, #654321 50%, #3E2723 100%)' }}
      >
        <div className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
          {displayRows.map(({ rowIdx }) =>
            displayCols(rowIdx).map(({ colIdx, cell }) => {
              const isDark = (rowIdx + colIdx) % 2 === 1;
              const piece = cell;
              const selected = isSelected(rowIdx, colIdx);
              const validTarget = isValidTarget(rowIdx, colIdx);
              const last = isLastMoveCell(rowIdx, colIdx);

              return (
                <div
                  key={`${rowIdx}-${colIdx}`}
                  className={`${cellSize} relative flex items-center justify-center cursor-pointer transition-all duration-150 select-none ${
                    isDark
                      ? 'bg-gradient-to-br from-emerald-800 to-emerald-900'
                      : 'bg-gradient-to-br from-amber-100 to-amber-200'
                  } ${selected ? 'ring-2 ring-yellow-400 ring-inset z-10' : ''} ${
                    validTarget ? 'ring-2 ring-green-400 ring-inset' : ''
                  } ${last ? 'bg-yellow-400/30' : ''}`}
                  onClick={() => handleCellClick(rowIdx, colIdx)}
                >
                  {validTarget && !piece && (
                    <div className="absolute w-4 h-4 rounded-full bg-green-400/60 z-20" />
                  )}
                  {piece && (
                    <div
                      className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full z-30 flex items-center justify-center ${
                        piece.color === 'light'
                          ? 'bg-gradient-to-br from-amber-200 via-amber-300 to-amber-500 shadow-[0_4px_12px_rgba(245,158,11,0.5)]'
                          : 'bg-gradient-to-br from-gray-600 via-gray-700 to-gray-900 shadow-[0_4px_12px_rgba(0,0,0,0.5)]'
                      } ${piece.type === 'king' ? 'ring-2 ring-yellow-300 ring-offset-2' : ''}`}
                    >
                      {piece.type === 'king' && <span className="text-lg sm:text-xl">👑</span>}
                      {piece.type === 'man' && (
                        <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full ${
                          piece.color === 'light'
                            ? 'bg-gradient-to-br from-amber-100 to-amber-300 shadow-inner'
                            : 'bg-gradient-to-br from-gray-500 to-gray-700 shadow-inner'
                        }`} />
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
        <div className="absolute -bottom-1 left-0 right-0 h-2 rounded-b-2xl" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.1))' }} />
      </div>
    </div>
  );
}
