import { Router } from "express";
import { db } from "@workspace/db";
import { habitsTable, habitCompletionsTable, userChallengesTable } from "@workspace/db";
import { sql } from "drizzle-orm";

const router = Router();

router.get("/dashboard/summary", async (req, res) => {
  try {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const [habits, completionsToday, activeChallenges, weeklyCompletions] = await Promise.all([
      db.select().from(habitsTable),
      db
        .select()
        .from(habitCompletionsTable)
        .where(sql`${habitCompletionsTable.completedAt} >= ${startOfDay}`),
      db
        .select()
        .from(userChallengesTable)
        .where(sql`${userChallengesTable.completed} = false`),
      db
        .select()
        .from(habitCompletionsTable)
        .where(sql`${habitCompletionsTable.completedAt} >= ${sevenDaysAgo}`),
    ]);

    const totalHabits = habits.length;
    const completedToday = completionsToday.length;
    const currentStreak = habits.reduce((max, h) => Math.max(max, h.streak), 0);
    const activeChallengesCount = activeChallenges.length;

    const maxPossibleThisWeek = totalHabits * 7;
    const weeklyCompletionRate =
      maxPossibleThisWeek > 0 ? Math.round((weeklyCompletions.length / maxPossibleThisWeek) * 100) : 0;

    const totalPoints = habits.reduce((sum, h) => sum + h.streak * 10, 0) + activeChallenges.length * 50;

    const recentActivity = [
      ...completionsToday.slice(0, 3).map((c) => ({
        type: "habit_complete",
        description: "Completed a habit today",
        timestamp: c.completedAt.toISOString(),
      })),
      ...activeChallenges.slice(0, 2).map((uc) => ({
        type: "challenge_active",
        description: `Challenge in progress — day ${uc.progressDays}`,
        timestamp: uc.startedAt.toISOString(),
      })),
    ].slice(0, 5);

    res.json({
      totalHabits,
      completedToday,
      currentStreak,
      activeChallenges: activeChallengesCount,
      weeklyCompletionRate,
      totalPoints,
      recentActivity,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get dashboard summary");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
