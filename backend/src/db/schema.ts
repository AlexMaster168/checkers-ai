import { pgTable, text, timestamp, uuid, integer, jsonb } from 'drizzle-orm/pg-core';

export const games = pgTable('games', {
  id: uuid('id').defaultRandom().primaryKey(),
  variant: text('variant').notNull(),
  mode: text('mode').notNull(),
  board: jsonb('board').notNull(),
  currentPlayer: text('current_player').notNull(),
  winner: text('winner'),
  moveHistory: jsonb('move_history').default('[]').notNull(),
  capturedLight: integer('captured_light').default(0).notNull(),
  capturedDark: integer('captured_dark').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export type Game = typeof games.$inferSelect;
export type NewGame = typeof games.$inferInsert;
