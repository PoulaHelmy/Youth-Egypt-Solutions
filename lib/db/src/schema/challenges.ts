import { pgTable, text, serial, integer, boolean, timestamp, pgEnum, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const challengeDifficultyEnum = pgEnum("challenge_difficulty", ["easy", "medium", "hard"]);
export const challengeCategoryEnum = pgEnum("challenge_category", [
  "focus",
  "health",
  "social",
  "learning",
  "mindfulness",
  "offline",
]);

export const challengesTable = pgTable("challenges", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  titleAr: text("title_ar").notNull(),
  description: text("description").notNull(),
  descriptionAr: text("description_ar").notNull(),
  durationDays: integer("duration_days").notNull(),
  difficulty: challengeDifficultyEnum("difficulty").notNull(),
  category: challengeCategoryEnum("category").notNull(),
  points: integer("points").notNull().default(100),
  participantsCount: integer("participants_count").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userChallengesTable = pgTable("user_challenges", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  challengeId: integer("challenge_id")
    .notNull()
    .references(() => challengesTable.id, { onDelete: "cascade" }),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  progressDays: integer("progress_days").notNull().default(0),
  completed: boolean("completed").notNull().default(false),
});

export const insertChallengeSchema = createInsertSchema(challengesTable).omit({ id: true, participantsCount: true, createdAt: true });
export const insertUserChallengeSchema = createInsertSchema(userChallengesTable).omit({ id: true, userId: true, startedAt: true, progressDays: true, completed: true });

export type InsertChallenge = z.infer<typeof insertChallengeSchema>;
export type Challenge = typeof challengesTable.$inferSelect;
export type UserChallenge = typeof userChallengesTable.$inferSelect;
