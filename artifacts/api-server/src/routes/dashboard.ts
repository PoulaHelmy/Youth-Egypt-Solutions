import { Router } from "express";
import { db } from "@workspace/db";
import { habitsTable, habitCompletionsTable, userChallengesTable } from "@workspace/db";
import { eq, sql, and } from "drizzle-orm";
import { requireAuth } from "../middlewares/requireAuth";

const router = Router();

router.get("/dashboard/summary", requireAuth, async (req, res) => {
  try {
    const userId = req.user!.id;
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const [habits, completionsToday, activeChallenges] = await Promise.all([
      db.select().from(habitsTable).where(eq(habitsTable.userId, userId)),
      db
        .select()
        .from(habitCompletionsTable)
        .where(sql`${habitCompletionsTable.completedAt} >= ${startOfDay}`),
      db
        .select()
        .from(userChallengesTable)
        .where(and(
          eq(userChallengesTable.userId, userId),
          eq(userChallengesTable.completed, false),
        )),
    ]);

    const habitIds = new Set(habits.map((h) => h.id));
    const completionsTodayMine = completionsToday.filter((c) => habitIds.has(c.habitId));

    // Weekly breakdown — last 7 days
    const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const weeklyBreakdown: { day: string; val: number }[] = [];

    for (let i = 6; i >= 0; i--) {
      const dayStart = new Date(now);
      dayStart.setDate(now.getDate() - i);
      dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(dayStart);
      dayEnd.setHours(23, 59, 59, 999);

      const dayCompletions = await db
        .select()
        .from(habitCompletionsTable)
        .where(sql`${habitCompletionsTable.completedAt} >= ${dayStart} AND ${habitCompletionsTable.completedAt} <= ${dayEnd} AND ${habitCompletionsTable.habitId} = ANY(ARRAY[${sql.raw(habits.map((h) => h.id).join(",") || "0")}]::int[])`);

      weeklyBreakdown.push({
        day: DAYS[dayStart.getDay()],
        val: dayCompletions.length,
      });
    }

    const totalHabits = habits.length;
    const completedToday = completionsTodayMine.length;
    const currentStreak = habits.reduce((max, h) => Math.max(max, h.streak), 0);
    const activeChallengesCount = activeChallenges.length;
    const weeklyTotal = weeklyBreakdown.reduce((s, d) => s + d.val, 0);
    const maxPossibleThisWeek = totalHabits * 7;
    const weeklyCompletionRate = maxPossibleThisWeek > 0 ? Math.round((weeklyTotal / maxPossibleThisWeek) * 100) : 0;
    const totalPoints = habits.reduce((sum, h) => sum + h.streak * 10, 0) + activeChallengesCount * 50;

    const recentActivity = [
      ...completionsTodayMine.slice(0, 3).map((c) => ({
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
      weeklyBreakdown,
      recentActivity,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get dashboard summary");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
