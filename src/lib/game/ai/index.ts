import { Board, Color, Move, VariantConfig } from '../types';
import { findValidMoves, makeMove, checkWinner } from '../rules';
import { getCell } from '../board';

function evaluateBoard(board: Board, color: Color, config: VariantConfig): number {
  let score = 0;
  const opponent: Color = color === 'light' ? 'dark' : 'light';
  const kingBonus = config.flyingKings ? 1.5 : 1.3;

  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      const piece = board[r][c];
      if (!piece) continue;
      let pieceScore = piece.type === 'king' ? 5 * kingBonus : 1;
      if (piece.type !== 'king') {
        const advancement = piece.color === 'light' ? r : board.length - 1 - r;
        pieceScore += advancement * 0.1;
        if (c >= 2 && c <= 5) pieceScore += 0.05;
      }
      score += piece.color === color ? pieceScore : -pieceScore;
    }
  }

  const myMoves = findValidMoves(board, color, config);
  const oppMoves = findValidMoves(board, opponent, config);
  score += (myMoves.length - oppMoves.length) * 0.05;
  return score;
}

function orderMoves(moves: Move[]): Move[] {
  return [...moves].sort((a, b) => {
    return (b.captures.length * 10 + (b.promotion ? 5 : 0)) -
           (a.captures.length * 10 + (a.promotion ? 5 : 0));
  });
}

function alphaBeta(
  board: Board, depth: number, alpha: number, beta: number,
  maximizing: boolean, color: Color, config: VariantConfig,
  startTime: number, timeLimit: number
): number {
  if (Date.now() - startTime > timeLimit) return evaluateBoard(board, color, config);

  const currentColor = maximizing ? color : color === 'light' ? 'dark' : 'light';
  const winner = checkWinner(board, currentColor, config);
  if (winner === color) return 1000 + depth;
  if (winner && winner !== color) return -1000 - depth;

  const moves = findValidMoves(board, currentColor, config);
  if (moves.length === 0) return maximizing ? -999 - depth : 999 + depth;
  if (depth === 0) return evaluateBoard(board, color, config);

  const orderedMoves = orderMoves(moves);

  if (maximizing) {
    let maxEval = -Infinity;
    for (const move of orderedMoves) {
      const piece = getCell(board, move.from)!;
      const newBoard = makeMove(board, move, piece, config);
      const eval_ = alphaBeta(newBoard, depth - 1, alpha, beta, false, color, config, startTime, timeLimit);
      maxEval = Math.max(maxEval, eval_);
      alpha = Math.max(alpha, eval_);
      if (beta <= alpha) break;
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const move of orderedMoves) {
      const piece = getCell(board, move.from)!;
      const newBoard = makeMove(board, move, piece, config);
      const eval_ = alphaBeta(newBoard, depth - 1, alpha, beta, true, color, config, startTime, timeLimit);
      minEval = Math.min(minEval, eval_);
      beta = Math.min(beta, eval_);
      if (beta <= alpha) break;
    }
    return minEval;
  }
}

export function findBestMove(
  board: Board, color: Color, config: VariantConfig,
  depth: number = 6, timeLimitMs: number = 5000
): Move | null {
  const moves = findValidMoves(board, color, config);
  if (moves.length === 0) return null;
  if (moves.length === 1) return moves[0];

  const startTime = Date.now();
  let bestMove = moves[0];
  let bestScore = -Infinity;
  const orderedMoves = orderMoves(moves);

  for (const move of orderedMoves) {
    if (Date.now() - startTime > timeLimitMs * 0.8) break;
    const piece = getCell(board, move.from)!;
    const newBoard = makeMove(board, move, piece, config);
    const score = alphaBeta(newBoard, depth - 1, -Infinity, Infinity, false, color, config, startTime, timeLimitMs);
    if (score > bestScore) { bestScore = score; bestMove = move; }
  }
  return bestMove;
}

export function findBestMoveAsync(
  board: Board, color: Color, config: VariantConfig,
  depth: number = 6, timeLimitMs: number = 5000
): Promise<Move | null> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(findBestMove(board, color, config, depth, timeLimitMs)), 50);
  });
}
