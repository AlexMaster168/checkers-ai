import { create } from 'zustand';
import { GameState, VariantId, GameMode, Color, Move, Position } from '../game/types';
import { VARIANTS } from '../game/variants';
import { createInitialBoard } from '../game/setup';
import { findValidMovesForPiece, makeMove, checkWinner } from '../game/rules';
import { getCell } from '../game/board';

interface GameStore extends GameState {
  initGame: (variant: VariantId, mode: GameMode) => void;
  selectPiece: (pos: Position) => void;
  makePlayerMove: (move: Move) => void;
  aiMove: () => Promise<void>;
  resetGame: () => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  board: [],
  currentPlayer: 'light',
  variant: 'russian',
  mode: 'ai',
  winner: null,
  moveHistory: [],
  selectedPiece: null,
  validMoves: [],
  capturedLight: 0,
  capturedDark: 0,
  isThinking: false,

  initGame: (variant: VariantId, mode: GameMode) => {
    const board = createInitialBoard(variant);
    set({
      board, currentPlayer: 'light', variant, mode, winner: null,
      moveHistory: [], selectedPiece: null, validMoves: [],
      capturedLight: 0, capturedDark: 0, isThinking: false,
    });
  },

  selectPiece: (pos: Position) => {
    const { board, variant, currentPlayer, selectedPiece } = get();
    const config = VARIANTS[variant];
    const piece = getCell(board, pos);
    if (!piece || piece.color !== currentPlayer) { set({ selectedPiece: null, validMoves: [] }); return; }
    if (selectedPiece && selectedPiece.row === pos.row && selectedPiece.col === pos.col) {
      set({ selectedPiece: null, validMoves: [] }); return;
    }
    set({ selectedPiece: pos, validMoves: findValidMovesForPiece(board, pos, config) });
  },

  makePlayerMove: (move: Move) => {
    const { board, variant, currentPlayer, moveHistory, capturedLight, capturedDark } = get();
    const config = VARIANTS[variant];
    const piece = getCell(board, move.from);
    if (!piece) return;
    const newBoard = makeMove(board, move, piece, config);
    const nextPlayer: Color = currentPlayer === 'light' ? 'dark' : 'light';
    set({
      board: newBoard, currentPlayer: nextPlayer,
      moveHistory: [...moveHistory, move], selectedPiece: null, validMoves: [],
      capturedLight: currentPlayer === 'dark' ? capturedLight + move.captures.length : capturedLight,
      capturedDark: currentPlayer === 'light' ? capturedDark + move.captures.length : capturedDark,
      winner: checkWinner(newBoard, nextPlayer, config),
    });
  },

  aiMove: async () => {
    const { board, variant, currentPlayer, isThinking, moveHistory, capturedLight, capturedDark } = get();
    if (isThinking) return;
    set({ isThinking: true });
    try {
      const { findBestMoveAsync } = await import('../game/ai');
      const config = VARIANTS[variant];
      const move = await findBestMoveAsync(board, currentPlayer, config, 6, 5000);
      if (!move) { set({ winner: currentPlayer === 'light' ? 'dark' : 'light', isThinking: false }); return; }
      const piece = getCell(board, move.from);
      if (!piece) { set({ isThinking: false }); return; }
      const newBoard = makeMove(board, move, piece, config);
      const nextPlayer: Color = currentPlayer === 'light' ? 'dark' : 'light';
      set({
        board: newBoard, currentPlayer: nextPlayer,
        moveHistory: [...moveHistory, move], selectedPiece: null, validMoves: [],
        capturedLight: currentPlayer === 'dark' ? capturedLight + move.captures.length : capturedLight,
        capturedDark: currentPlayer === 'light' ? capturedDark + move.captures.length : capturedDark,
        winner: checkWinner(newBoard, nextPlayer, config), isThinking: false,
      });
    } catch { set({ isThinking: false }); }
  },

  resetGame: () => { const { variant, mode } = get(); get().initGame(variant, mode); },
}));
