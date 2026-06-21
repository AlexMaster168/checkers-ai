import { Board, Cell, Color, Piece, Position, Move } from './types.js';

export function createBoard(size: number, initialSetup: (row: number, col: number) => Cell): Board {
  const board: Board = [];
  for (let r = 0; r < size; r++) {
    const row: Cell[] = [];
    for (let c = 0; c < size; c++) {
      row.push(initialSetup(r, c));
    }
    board.push(row);
  }
  return board;
}

export function isDarkSquare(row: number, col: number): boolean {
  return (row + col) % 2 === 1;
}

export function isOnBoard(pos: Position, size: number): boolean {
  return pos.row >= 0 && pos.row < size && pos.col >= 0 && pos.col < size;
}

export function getCell(board: Board, pos: Position): Cell {
  return board[pos.row]?.[pos.col] ?? null;
}

export function setCell(board: Board, pos: Position, piece: Cell): Board {
  const newBoard = board.map((row) => [...row]);
  newBoard[pos.row][pos.col] = piece;
  return newBoard;
}

export function cloneBoard(board: Board): Board {
  return board.map((row) => row.map((cell) => (cell ? { ...cell } : null)));
}

export function findPieces(board: Board, color: Color): Position[] {
  const positions: Position[] = [];
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      const piece = board[r][c];
      if (piece && piece.color === color) {
        positions.push({ row: r, col: c });
      }
    }
  }
  return positions;
}

export function countPieces(board: Board, color: Color): number {
  return findPieces(board, color).length;
}

export function isEnemy(board: Board, pos: Position, myColor: Color): boolean {
  const piece = getCell(board, pos);
  return piece !== null && piece.color !== myColor;
}

export function isEmpty(board: Board, pos: Position): boolean {
  return getCell(board, pos) === null;
}

export function isOwned(board: Board, pos: Position, myColor: Color): boolean {
  const piece = getCell(board, pos);
  return piece !== null && piece.color === myColor;
}

export function opponentColor(color: Color): Color {
  return color === 'light' ? 'dark' : 'light';
}

export function applyMove(board: Board, move: Move, piece: Piece): Board {
  const newBoard = cloneBoard(board);
  newBoard[move.from.row][move.from.col] = null;
  newBoard[move.to.row][move.to.col] = { ...piece };
  for (const cap of move.captures) {
    newBoard[cap.row][cap.col] = null;
  }
  return newBoard;
}

export function getDiagonalDirections(): Position[] {
  return [
    { row: -1, col: -1 },
    { row: -1, col: 1 },
    { row: 1, col: -1 },
    { row: 1, col: 1 },
  ];
}

export function getOrthogonalDirections(): Position[] {
  return [
    { row: -1, col: 0 },
    { row: 1, col: 0 },
    { row: 0, col: -1 },
    { row: 0, col: 1 },
  ];
}

export function posEqual(a: Position, b: Position): boolean {
  return a.row === b.row && a.col === b.col;
}

export function posInList(list: Position[], pos: Position): boolean {
  return list.some((p) => posEqual(p, pos));
}
