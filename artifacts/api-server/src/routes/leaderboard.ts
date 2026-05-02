import { Router } from "express";
import { db } from "@workspace/db";
import { leaderboardUsersTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router = Router();

router.get("/leaderboard", async (req, res) => {
  try {
    const users = await db
      .select()
      .from(leaderboardUsersTable)
      .orderBy(desc(leaderboardUsersTable.totalPoints));
    const result = users.map((u, i) => ({
      rank: i + 1,
      userId: u.id,
      displayName: u.displayName,
      totalPoints: u.totalPoints,
      currentStreak: u.currentStreak,
      completedChallenges: u.completedChallenges,
      avatarUrl: u.avatarUrl,
    }));
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to get leaderboard");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
