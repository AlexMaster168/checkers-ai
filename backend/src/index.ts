import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { db } from './db/index.js';
import { games } from './db/schema.js';
import { VariantId, Board, Color, GameMode, Move } from './lib/types.js';
import { VARIANTS, getAllVariants } from './lib/variants.js';
import { findBestMove } from './lib/ai.js';
import { eq } from 'drizzle-orm';

const app = new Hono();

app.use('*', cors({
  origin: (origin) => {
    const allowed = process.env.CORS_ORIGIN || 'http://localhost:3000';
    if (!origin || origin === allowed) return origin;
    return allowed;
  },
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

app.get('/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/variants', (c) => {
  return c.json(getAllVariants());
});

app.get('/variants/:id', (c) => {
  const id = c.req.param('id') as VariantId;
  const variant = VARIANTS[id];
  if (!variant) {
    return c.json({ error: 'Variant not found' }, 404);
  }
  return c.json(variant);
});

app.post('/games', async (c) => {
  try {
    const body = await c.req.json();
    const { variant, mode } = body as { variant: VariantId; mode: GameMode };

    if (!variant || !mode) {
      return c.json({ error: 'Missing variant or mode' }, 400);
    }

    const config = VARIANTS[variant];
    if (!config) {
      return c.json({ error: 'Invalid variant' }, 400);
    }

    const board = createInitialBoard(variant);
    const [game] = await db.insert(games).values({
      variant,
      mode,
      board: board as unknown as Record<string, unknown>,
      currentPlayer: 'light',
    }).returning();

    return c.json(game);
  } catch (error) {
    console.error('Create game error:', error);
    return c.json({ error: 'Failed to create game' }, 500);
  }
});

app.get('/games/:id', async (c) => {
  const id = c.req.param('id');
  const [game] = await db.select().from(games).where(eq(games.id, id));
  if (!game) {
    return c.json({ error: 'Game not found' }, 404);
  }
  return c.json(game);
});

app.post('/games/:id/move', async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    const { from, to } = body;

    const [game] = await db.select().from(games).where(eq(games.id, id));
    if (!game) {
      return c.json({ error: 'Game not found' }, 404);
    }

    if (game.winner) {
      return c.json({ error: 'Game is over' }, 400);
    }

    const config = VARIANTS[game.variant as VariantId];
    const board = game.board as unknown as Board;

    const { findValidMoves, makeMove } = await import('./lib/rules.js');
    const moves = findValidMoves(board, game.currentPlayer as Color, config);
    const move = moves.find(
      (m) => m.from.row === from.row && m.from.col === from.col &&
             m.to.row === to.row && m.to.col === to.col
    );

    if (!move) {
      return c.json({ error: 'Invalid move' }, 400);
    }

    const { getCell } = await import('./lib/board.js');
    const piece = getCell(board, move.from);
    if (!piece) {
      return c.json({ error: 'No piece at position' }, 400);
    }

    const newBoard = makeMove(board, move, piece, config);
    const nextPlayer: Color = game.currentPlayer === 'light' ? 'dark' : 'light';
    const { checkWinner } = await import('./lib/rules.js');
    const winner = checkWinner(newBoard, nextPlayer, config);

    await db.update(games).set({
      board: newBoard as unknown as Record<string, unknown>,
      currentPlayer: nextPlayer,
      winner,
      moveHistory: [...(game.moveHistory as unknown as Move[]), move],
      capturedLight: game.capturedLight + (game.currentPlayer === 'dark' ? move.captures.length : 0),
      capturedDark: game.capturedDark + (game.currentPlayer === 'light' ? move.captures.length : 0),
      updatedAt: new Date(),
    }).where(eq(games.id, id));

    const [updated] = await db.select().from(games).where(eq(games.id, id));
    return c.json(updated);
  } catch (error) {
    console.error('Move error:', error);
    return c.json({ error: 'Failed to make move' }, 500);
  }
});

app.post('/ai/move', async (c) => {
  try {
    const body = await c.req.json();
    const { board, color, variant, depth } = body as {
      board: Board;
      color: Color;
      variant: VariantId;
      depth?: number;
    };

    if (!board || !color || !variant) {
      return c.json({ error: 'Missing required fields' }, 400);
    }

    const config = VARIANTS[variant];
    if (!config) {
      return c.json({ error: 'Invalid variant' }, 400);
    }

    const move = findBestMove(board, color, config, depth || 6, 5000);
    return c.json({ move });
  } catch (error) {
    console.error('AI move error:', error);
    return c.json({ error: 'Failed to compute AI move' }, 500);
  }
});

function createInitialBoard(variantId: VariantId): (Record<string, unknown> | null)[][] {
  const config = VARIANTS[variantId];

  if (variantId === 'turkish') {
    return Array.from({ length: config.boardSize }, (_, r) =>
      Array.from({ length: config.boardSize }, () => {
        if (r < 2) return { color: 'light', type: 'man' };
        if (r >= config.boardSize - 2) return { color: 'dark', type: 'man' };
        return null;
      })
    );
  }

  const darkPieceRows = Math.ceil(config.piecesPerPlayer / (config.boardSize / 2));
  const darkStartRow = config.boardSize - darkPieceRows;

  return Array.from({ length: config.boardSize }, (_, r) =>
    Array.from({ length: config.boardSize }, (_c, colIdx) => {
      if ((r + colIdx) % 2 !== 1) return null;
      if (r < darkPieceRows) return { color: 'light', type: 'man' };
      if (r >= darkStartRow) return { color: 'dark', type: 'man' };
      return null;
    })
  );
}

const port = parseInt(process.env.PORT || '5000', 10);

console.log(`Backend running on http://localhost:${port}`);

serve({
  fetch: app.fetch,
  port,
});

export default app;
