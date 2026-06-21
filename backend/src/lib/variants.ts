import { VariantConfig, VariantId } from './types.js';

export const VARIANTS: Record<VariantId, VariantConfig> = {
  russian: {
    id: 'russian', name: 'Russian', nameRu: 'Русские шашки',
    boardSize: 8, piecesPerPlayer: 12, flyingKings: false,
    backwardCapturesRegular: true, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: false,
    promotionRow: 0, stopOnPromotion: false,
  },
  english: {
    id: 'english', name: 'English', nameRu: 'Английские шашки',
    boardSize: 8, piecesPerPlayer: 12, flyingKings: true,
    backwardCapturesRegular: false, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: false,
    promotionRow: 0, stopOnPromotion: false,
  },
  italian: {
    id: 'italian', name: 'Italian', nameRu: 'Итальянские шашки',
    boardSize: 8, piecesPerPlayer: 12, flyingKings: true,
    backwardCapturesRegular: false, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: false,
    promotionRow: 0, stopOnPromotion: true,
  },
  brazilian: {
    id: 'brazilian', name: 'Brazilian', nameRu: 'Бразильские шашки',
    boardSize: 8, piecesPerPlayer: 12, flyingKings: true,
    backwardCapturesRegular: true, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: false,
    promotionRow: 0, stopOnPromotion: false,
  },
  turkish: {
    id: 'turkish', name: 'Turkish', nameRu: 'Турецкие шашки',
    boardSize: 8, piecesPerPlayer: 16, flyingKings: true,
    backwardCapturesRegular: false, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: true,
    promotionRow: 0, stopOnPromotion: false,
  },
  canadian: {
    id: 'canadian', name: 'Canadian', nameRu: 'Канадские шашки',
    boardSize: 10, piecesPerPlayer: 20, flyingKings: true,
    backwardCapturesRegular: false, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: false,
    promotionRow: 0, stopOnPromotion: false,
  },
  international: {
    id: 'international', name: 'International', nameRu: 'Международные шашки',
    boardSize: 10, piecesPerPlayer: 20, flyingKings: true,
    backwardCapturesRegular: false, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: false,
    promotionRow: 0, stopOnPromotion: false,
  },
};

export function getVariant(id: VariantId): VariantConfig {
  return VARIANTS[id];
}

export function getAllVariants(): VariantConfig[] {
  return Object.values(VARIANTS);
}
