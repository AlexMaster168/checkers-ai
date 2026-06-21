import { Board, VariantConfig, VariantId } from './types';
import { isDarkSquare, createBoard } from './board';
import { VARIANTS } from './variants';

function setupDiagonalBoard(config: VariantConfig): Board {
  const pieceRows = Math.ceil(config.piecesPerPlayer / (config.boardSize / 2));
  const darkStartRow = config.boardSize - pieceRows;

  return createBoard(config.boardSize, (row, col) => {
    if (!isDarkSquare(row, col)) return null;
    if (row < pieceRows) return { color: 'dark', type: 'man' };
    if (row >= darkStartRow) return { color: 'light', type: 'man' };
    return null;
  });
}

function setupTurkishBoard(config: VariantConfig): Board {
  return createBoard(config.boardSize, (row) => {
    if (row < 2) return { color: 'dark', type: 'man' };
    if (row >= config.boardSize - 2) return { color: 'light', type: 'man' };
    return null;
  });
}

export function createInitialBoard(variantId: VariantId): Board {
  const config = VARIANTS[variantId];
  return variantId === 'turkish' ? setupTurkishBoard(config) : setupDiagonalBoard(config);
}
