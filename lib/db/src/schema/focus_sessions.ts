import { pgTable, serial, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const focusSessionsTable = pgTable("focus_sessions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  durationMinutes: integer("duration_minutes").notNull().default(25),
  completedAt: timestamp("completed_at").defaultNow().notNull(),
});

export const insertFocusSessionSchema = createInsertSchema(focusSessionsTable).omit({ id: true, completedAt: true });

export type InsertFocusSession = z.infer<typeof insertFocusSessionSchema>;
export type FocusSession = typeof focusSessionsTable.$inferSelect;
