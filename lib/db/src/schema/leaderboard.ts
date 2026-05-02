import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const leaderboardUsersTable = pgTable("leaderboard_users", {
  id: serial("id").primaryKey(),
  displayName: text("display_name").notNull(),
  totalPoints: integer("total_points").notNull().default(0),
  currentStreak: integer("current_streak").notNull().default(0),
  completedChallenges: integer("completed_challenges").notNull().default(0),
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertLeaderboardUserSchema = createInsertSchema(leaderboardUsersTable).omit({ id: true, createdAt: true });

export type InsertLeaderboardUser = z.infer<typeof insertLeaderboardUserSchema>;
export type LeaderboardUser = typeof leaderboardUsersTable.$inferSelect;
