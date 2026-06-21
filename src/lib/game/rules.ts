import {
  Board, Cell, Color, Move, Piece, PieceType, Position, VariantConfig,
} from './types';
import {
  getCell, isOnBoard, isEmpty, isEnemy, getDiagonalDirections, getOrthogonalDirections,
} from './board';

function getForwardDirections(color: Color, orthogonal: boolean): Position[] {
  const allDirs = orthogonal ? getOrthogonalDirections() : getDiagonalDirections();
  return color === 'light'
    ? allDirs.filter((d) => d.row === -1)
    : allDirs.filter((d) => d.row === 1);
}

function getAllDirections(orthogonal: boolean): Position[] {
  return orthogonal ? getOrthogonalDirections() : getDiagonalDirections();
}

function getMoveDirections(piece: Piece, config: VariantConfig): Position[] {
  if (piece.type === 'king') return getAllDirections(config.orthogonalMovement);
  return getForwardDirections(piece.color, config.orthogonalMovement);
}

function getCaptureDirections(piece: Piece, config: VariantConfig): Position[] {
  if (piece.type === 'king') return getAllDirections(config.orthogonalMovement);
  if (config.backwardCapturesRegular) return getAllDirections(config.orthogonalMovement);
  return getForwardDirections(piece.color, config.orthogonalMovement);
}

function getSlidingCaptures(board: Board, pos: Position, piece: Piece, config: VariantConfig): Move[] {
  if (!config.flyingKings || piece.type !== 'king') return [];
  const moves: Move[] = [];
  const dirs = getCaptureDirections(piece, config);
  const size = board.length;

  for (const dir of dirs) {
    let r = pos.row + dir.row;
    let c = pos.col + dir.col;
    let foundEnemy = false;
    let enemyPos: Position | null = null;

    while (isOnBoard({ row: r, col: c }, size)) {
      if (!foundEnemy) {
        if (isEmpty(board, { row: r, col: c })) { r += dir.row; c += dir.col; continue; }
        if (isEnemy(board, { row: r, col: c }, piece.color)) {
          foundEnemy = true; enemyPos = { row: r, col: c }; r += dir.row; c += dir.col; continue;
        }
        break;
      }
      if (isEmpty(board, { row: r, col: c })) {
        moves.push({ from: pos, to: { row: r, col: c }, captures: [enemyPos!] });
        r += dir.row; c += dir.col; continue;
      }
      break;
    }
  }
  return moves;
}

function getSlidingMoves(board: Board, pos: Position, piece: Piece, config: VariantConfig): Move[] {
  if (!config.flyingKings || piece.type !== 'king') return [];
  const moves: Move[] = [];
  const dirs = getMoveDirections(piece, config);
  const size = board.length;

  for (const dir of dirs) {
    let r = pos.row + dir.row;
    let c = pos.col + dir.col;
    while (isOnBoard({ row: r, col: c }, size)) {
      if (isEmpty(board, { row: r, col: c })) {
        moves.push({ from: pos, to: { row: r, col: c }, captures: [] });
        r += dir.row; c += dir.col; continue;
      }
      break;
    }
  }
  return moves;
}

function findCapturesForPiece(board: Board, pos: Position, piece: Piece, config: VariantConfig): Move[] {
  const moves: Move[] = [];
  const dirs = getCaptureDirections(piece, config);
  const size = board.length;

  for (const dir of dirs) {
    const midPos = { row: pos.row + dir.row, col: pos.col + dir.col };
    if (!isOnBoard(midPos, size)) continue;
    if (!isEnemy(board, midPos, piece.color)) continue;
    if (piece.type === 'king' && config.flyingKings) continue;
    const landPos = { row: midPos.row + dir.row, col: midPos.col + dir.col };
    if (!isOnBoard(landPos, size)) continue;
    if (!isEmpty(board, landPos)) continue;
    moves.push({ from: pos, to: landPos, captures: [midPos] });
  }

  if (config.flyingKings && piece.type === 'king') {
    moves.push(...getSlidingCaptures(board, pos, piece, config));
  }
  return moves;
}

function findSimpleMovesForPiece(board: Board, pos: Position, piece: Piece, config: VariantConfig): Move[] {
  const moves: Move[] = [];
  const dirs = getMoveDirections(piece, config);
  const size = board.length;

  for (const dir of dirs) {
    const newPos = { row: pos.row + dir.row, col: pos.col + dir.col };
    if (!isOnBoard(newPos, size)) continue;
    if (!isEmpty(board, newPos)) continue;
    moves.push({ from: pos, to: newPos, captures: [] });
  }

  if (config.flyingKings && piece.type === 'king') {
    moves.push(...getSlidingMoves(board, pos, piece, config));
  }
  return moves;
}

function isPromotionSquare(pos: Position, piece: Piece, config: VariantConfig): boolean {
  return (
    (piece.color === 'light' && pos.row === config.promotionRow) ||
    (piece.color === 'dark' && pos.row === config.boardSize - 1)
  );
}

function findAllCaptures(board: Board, color: Color, config: VariantConfig): Move[] {
  const pieces: { pos: Position; piece: Piece }[] = [];
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      const piece = board[r][c];
      if (piece && piece.color === color) pieces.push({ pos: { row: r, col: c }, piece });
    }
  }
  const allCaptures: Move[] = [];
  for (const { pos, piece } of pieces) {
    allCaptures.push(...findCapturesForPiece(board, pos, piece, config));
  }
  return allCaptures;
}

function findMultiCaptures(board: Board, move: Move, piece: Piece, config: VariantConfig): Move[] {
  const newBoard = board.map((row: Cell[]) => [...row]);
  newBoard[move.from.row][move.from.col] = null;
  for (const cap of move.captures) newBoard[cap.row][cap.col] = null;

  const toPiece: Piece = {
    color: piece.color,
    type: isPromotionSquare(move.to, piece, config) && !config.stopOnPromotion ? 'king' : piece.type,
  };
  newBoard[move.to.row][move.to.col] = toPiece;

  if (toPiece.type !== piece.type && !config.stopOnPromotion) return [];

  const continuations = findCapturesForPiece(newBoard, move.to, toPiece, config);
  return continuations.map((cont) => ({
    ...cont, from: move.from, captures: [...move.captures, ...cont.captures],
  }));
}

export function findValidMoves(board: Board, color: Color, config: VariantConfig): Move[] {
  if (config.mandatoryCaptures) {
    const captures = findAllCaptures(board, color, config);
    if (captures.length > 0) {
      const multiCaptures: Move[] = [];
      for (const cap of captures) {
        const piece = getCell(board, cap.from)!;
        const multi = findMultiCaptures(board, cap, piece, config);
        multiCaptures.push(...(multi.length > 0 ? multi : [cap]));
      }
      const maxLen = Math.max(...multiCaptures.map((m) => m.captures.length));
      return multiCaptures.filter((m) => m.captures.length === maxLen);
    }
  }

  const moves: Move[] = [];
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      const piece = board[r][c];
      if (piece && piece.color === color) {
        moves.push(...findSimpleMovesForPiece(board, { row: r, col: c }, piece, config));
      }
    }
  }
  return moves;
}

export function findValidMovesForPiece(board: Board, pos: Position, config: VariantConfig): Move[] {
  const piece = getCell(board, pos);
  if (!piece) return [];

  if (config.mandatoryCaptures) {
    const allCaptures = findAllCaptures(board, piece.color, config);
    const myCaptures = allCaptures.filter((m) => m.from.row === pos.row && m.from.col === pos.col);
    if (myCaptures.length > 0) {
      const multiCaptures: Move[] = [];
      for (const cap of myCaptures) {
        const multi = findMultiCaptures(board, cap, piece, config);
        multiCaptures.push(...(multi.length > 0 ? multi : [cap]));
      }
      const maxLen = Math.max(...multiCaptures.map((m) => m.captures.length));
      return multiCaptures.filter((m) => m.captures.length === maxLen);
    }
    if (findAllCaptures(board, piece.color, config).length > 0) return [];
  }

  return findSimpleMovesForPiece(board, pos, piece, config);
}

export function makeMove(board: Board, move: Move, piece: Piece, config: VariantConfig): Board {
  const newBoard = board.map((row: Cell[]) => [...row]);
  newBoard[move.from.row][move.from.col] = null;
  for (const cap of move.captures) newBoard[cap.row][cap.col] = null;
  const shouldPromote = isPromotionSquare(move.to, piece, config);
  const newType: PieceType = shouldPromote && !config.stopOnPromotion ? 'king' : piece.type;
  newBoard[move.to.row][move.to.col] = { color: piece.color, type: newType };
  return newBoard;
}

export function checkWinner(board: Board, color: Color, config: VariantConfig): Color | null {
  if (findValidMoves(board, color, config).length === 0) {
    return color === 'light' ? 'dark' : 'light';
  }
  let lightCount = 0;
  let darkCount = 0;
  for (const row of board) {
    for (const piece of row) {
      if (piece) {
        if (piece.color === 'light') lightCount++;
        else darkCount++;
      }
    }
  }
  if (lightCount === 0) return 'dark';
  if (darkCount === 0) return 'light';
  return null;
}
