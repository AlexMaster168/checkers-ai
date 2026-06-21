export type Color = 'light' | 'dark';
export type PieceType = 'man' | 'king';

export interface Piece {
  color: Color;
  type: PieceType;
}

export type Cell = Piece | null;

export interface Position {
  row: number;
  col: number;
}

export interface Move {
  from: Position;
  to: Position;
  captures: Position[];
  promotion?: boolean;
}

export type Board = Cell[][];

export type GameMode = 'ai' | 'pvp';

export type VariantId =
  | 'russian'
  | 'english'
  | 'italian'
  | 'brazilian'
  | 'turkish'
  | 'canadian'
  | 'international';

export interface VariantConfig {
  id: VariantId;
  name: string;
  nameRu: string;
  boardSize: number;
  piecesPerPlayer: number;
  flyingKings: boolean;
  backwardCapturesRegular: boolean;
  backwardCapturesKing: boolean;
  mandatoryCaptures: boolean;
  orthogonalMovement: boolean;
  promotionRow: number;
  stopOnPromotion: boolean;
}
