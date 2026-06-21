import { VariantConfig, VariantId } from '../types';

export const VARIANTS: Record<VariantId, VariantConfig> = {
  russian: {
    id: 'russian', name: 'Russian', nameRu: 'Русские шашки',
    boardSize: 8, piecesPerPlayer: 12, flyingKings: false,
    backwardCapturesRegular: true, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: false,
    promotionRow: 0, stopOnPromotion: false,
    description: 'Классические русские шашки на доске 8x8. Обязательное взятие, шашки могут бить назад.',
    rules: '# Русские шашки (8x8)\n\n## Расстановка\n- Доска 8x8, 12 шашек у каждого игрока\n- Шашки стоят на тёмных клетках первых трёх рядов\n\n## Ход\n- Обычная шашка ходит на 1 клетку по диагонали вперёд\n- Дамка ходит на 1 клетку по диагонали вперёд и назад\n\n## Взятие (обязательное!)\n- Если можно взять шашку противника — нужно это сделать\n- **Русские шашки могут бить назад!** (и дамки, и обычные шашки)\n- Множественное взятие обязательно\n\n## Превращение в дамку\n- Шашка, дошедшая до последнего ряда, становится дамкой сразу\n\n## Дамка\n- Ходит на 1 клетку по диагонали (вперёд и назад)\n- НЕ летает\n\n## Победа\n- Съесть все шашки противника или оставить без ходов',
  },
  english: {
    id: 'english', name: 'English', nameRu: 'Английские шашки',
    boardSize: 8, piecesPerPlayer: 12, flyingKings: true,
    backwardCapturesRegular: false, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: false,
    promotionRow: 0, stopOnPromotion: false,
    description: 'Английские шашки — дамки летают по диагонали. Обычные шашки бьют только вперёд.',
    rules: '# Английские шашки (8x8)\n\n## Расстановка\n- Доска 8x8, 12 шашек у каждого игрока\n\n## Ход\n- Обычная шашка ходит на 1 клетку по диагонали вперёд\n- Дамка ЛЕТАЕТ — ходит на любое количество клеток по диагонали\n\n## Взятие (обязательное!)\n- Обычные шашки бьют только ВПЕРЁД\n- Дамки бьют по диагонали на любом расстоянии\n- Множественное взятие обязательно\n\n## Превращение в дамку\n- Шашка, дошедшая до последнего ряда, становится дамкой сразу\n\n## Победа\n- Съесть все шашки противника или оставить без ходов',
  },
  italian: {
    id: 'italian', name: 'Italian', nameRu: 'Итальянские шашки',
    boardSize: 8, piecesPerPlayer: 12, flyingKings: true,
    backwardCapturesRegular: false, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: false,
    promotionRow: 0, stopOnPromotion: true,
    description: 'Итальянские шашки — при превращении шашка останавливается на дамочном поле.',
    rules: '# Итальянские шашки (8x8)\n\n## Расстановка\n- Доска 8x8, 12 шашек у каждого игрока\n\n## Ход\n- Обычная шашка ходит на 1 клетку по диагонали вперёд\n- Дамка летает по диагонали\n\n## Взятие (обязательное!)\n- Обычные шашки бьют только ВПЕРЁД\n- Дамки бьют по диагонали на любом расстоянии\n\n## Превращение в дамку\n- **Особенность:** шашка останавливается на дамочном поле\n- На следующем ходу она может двигаться уже как дамка\n\n## Победа\n- Съесть все шашки противника или оставить без ходов',
  },
  brazilian: {
    id: 'brazilian', name: 'Brazilian', nameRu: 'Бразильские шашки',
    boardSize: 8, piecesPerPlayer: 12, flyingKings: true,
    backwardCapturesRegular: true, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: false,
    promotionRow: 0, stopOnPromotion: false,
    description: 'Бразильские шашки — международные правила на малой доске. Обычные шашки бьют назад!',
    rules: '# Бразильские шашки (8x8)\n\n## Расстановка\n- Доска 8x8, 12 шашек у каждого игрока\n\n## Ход\n- Обычная шашка ходит на 1 клетку по диагонали вперёд\n- Дамка летает по диагонали\n\n## Взятие (обязательное!)\n- **Обычные шашки бьют ВПЕРЁД и НАЗАД!**\n- Дамки бьют по диагонали на любом расстоянии\n- Взятие вперёд обязательнее, чем назад\n\n## Превращение в дамку\n- Шашка, дошедшая до последнего ряда, становится дамкой сразу\n\n## Победа\n- Съесть все шашки противника или оставить без ходов',
  },
  turkish: {
    id: 'turkish', name: 'Turkish', nameRu: 'Турецкие шашки',
    boardSize: 8, piecesPerPlayer: 16, flyingKings: true,
    backwardCapturesRegular: false, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: true,
    promotionRow: 0, stopOnPromotion: false,
    description: 'Турецкие шашки — шашки двигаются ортогонально (вверх-вниз-влево-вправо).',
    rules: '# Турецкие шашки (8x8)\n\n## Расстановка\n- Доска 8x8, 16 шашек у каждого игрока\n- Шашки стоят на ВСЕХ клетках первых двух рядов\n\n## Ход (Ортогональный!)\n- Обычная шашка ходит на 1 клетку ВВЕРХ, ВНИЗ, ВЛЕВО или ВПРАВО\n- Дамка ходит на любое количество клеток по горизонтали/вертикали\n\n## Взятие (обязательное!)\n- Обычные шашки бьют только ВПЕРЁД\n- Дамки бьют по горизонтали/вертикали на любом расстоянии\n\n## Превращение в дамку\n- Шашка, дошедшая до последнего ряда, становится дамкой сразу\n\n## Победа\n- Съесть все шашки противника или оставить без ходов',
  },
  canadian: {
    id: 'canadian', name: 'Canadian', nameRu: 'Канадские шашки',
    boardSize: 10, piecesPerPlayer: 20, flyingKings: true,
    backwardCapturesRegular: false, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: false,
    promotionRow: 0, stopOnPromotion: false,
    description: 'Канадские шашки — большая доска 10x10, 20 шашек. Международные правила.',
    rules: '# Канадские шашки (10x10)\n\n## Расстановка\n- Доска 10x10, 20 шашек у каждого игрока\n\n## Ход\n- Обычная шашка ходит на 1 клетку по диагонали вперёд\n- Дамка летает по диагонали\n\n## Взятие (обязательное!)\n- Обычные шашки бьют только ВПЕРЁД\n- Дамки бьют по диагонали на любом расстоянии\n- Взятие вперёд обязательнее, чем назад\n\n## Превращение в дамку\n- Шашка, дошедшая до последнего ряда, становится дамкой сразу\n\n## Победа\n- Съесть все шашки противника или оставить без ходов',
  },
  international: {
    id: 'international', name: 'International', nameRu: 'Международные шашки',
    boardSize: 10, piecesPerPlayer: 20, flyingKings: true,
    backwardCapturesRegular: false, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: false,
    promotionRow: 0, stopOnPromotion: false,
    description: 'Международные шашки — официальный турнирный вариант на доске 10x10.',
    rules: '# Международные шашки (10x10)\n\n## Расстановка\n- Доска 10x10, 20 шашек у каждого игрока\n\n## Ход\n- Обычная шашка ходит на 1 клетку по диагонали вперёд\n- Дамка летает по диагонали\n\n## Взятие (обязательное!)\n- Обычные шашки бьют только ВПЕРЁД\n- Дамки бьют по диагонали на любом расстоянии\n- Взятие вперёд обязательнее, чем назад\n\n## Превращение в дамку\n- Шашка, дошедшая до последнего ряда, становится дамкой сразу\n\n## Победа\n- Съесть все шашки противника или оставить без ходов',
  },
  spanish: {
    id: 'spanish', name: 'Spanish', nameRu: 'Испанские шашки',
    boardSize: 8, piecesPerPlayer: 12, flyingKings: true,
    backwardCapturesRegular: true, backwardCapturesKing: true,
    mandatoryCaptures: true, orthogonalMovement: false,
    promotionRow: 0, stopOnPromotion: false,
    description: 'Испанские шашки (Damas) — классический вариант на доске 8x8 с летающими дамками и взятием назад.',
    rules: '# Испанские шашки (8x8)\n\n## Расстановка\n- Доска 8x8, 12 шашек у каждого игрока\n- Шашки стоят на тёмных клетках первых трёх рядов\n\n## Ход\n- Обычная шашка ходит на 1 клетку по диагонали вперёд\n- Дамка ЛЕТАЕТ — ходит на любое количество клеток по диагонали\n\n## Взятие (обязательное!)\n- Обычные шашки бьют ВПЕРЁД и НАЗАД\n- Дамки бьют по диагонали на любом расстоянии\n- Множественное взятие обязательно\n\n## Превращение в дамку\n- Шашка, дошедшая до последнего ряда, становится дамкой сразу\n\n## Победа\n- Съесть все шашки противника или оставить без ходов',
  },
};

export function getVariant(id: VariantId): VariantConfig {
  return VARIANTS[id];
}

export function getAllVariants(): VariantConfig[] {
  return Object.values(VARIANTS);
}
