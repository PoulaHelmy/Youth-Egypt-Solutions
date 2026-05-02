import { pgTable, text, serial, integer, boolean, timestamp, pgEnum, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const habitCategoryEnum = pgEnum("habit_category", [
  "focus",
  "health",
  "social",
  "learning",
  "mindfulness",
  "offline",
]);

export const habitFrequencyEnum = pgEnum("habit_frequency", ["daily", "weekly"]);

export const habitsTable = pgTable("habits", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  name: text("name").notNull(),
  nameAr: text("name_ar").notNull(),
  category: habitCategoryEnum("category").notNull(),
  frequency: habitFrequencyEnum("frequency").notNull().default("daily"),
  targetMinutes: integer("target_minutes"),
  streak: integer("streak").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const habitCompletionsTable = pgTable("habit_completions", {
  id: serial("id").primaryKey(),
  habitId: integer("habit_id")
    .notNull()
    .references(() => habitsTable.id, { onDelete: "cascade" }),
  completedAt: timestamp("completed_at").defaultNow().notNull(),
});

export const insertHabitSchema = createInsertSchema(habitsTable).omit({ id: true, userId: true, streak: true, createdAt: true });
export const insertHabitCompletionSchema = createInsertSchema(habitCompletionsTable).omit({ id: true, completedAt: true });

export type InsertHabit = z.infer<typeof insertHabitSchema>;
export type Habit = typeof habitsTable.$inferSelect;
export type HabitCompletion = typeof habitCompletionsTable.$inferSelect;
