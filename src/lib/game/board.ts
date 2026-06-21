import { Board, Cell, Color, Position } from './types';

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

export function isEnemy(board: Board, pos: Position, myColor: Color): boolean {
  const piece = getCell(board, pos);
  return piece !== null && piece.color !== myColor;
}

export function isEmpty(board: Board, pos: Position): boolean {
  return getCell(board, pos) === null;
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
