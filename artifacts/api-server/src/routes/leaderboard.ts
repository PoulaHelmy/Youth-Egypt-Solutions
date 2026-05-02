import { Router } from "express";
import { db } from "@workspace/db";
import { sql } from "drizzle-orm";

const router = Router();

router.get("/leaderboard", async (req, res) => {
  try {
    const result = await db.execute(sql`
      SELECT
        u.id,
        COALESCE(
          NULLIF(TRIM(COALESCE(u.first_name, '') || ' ' || COALESCE(u.last_name, '')), ''),
          SPLIT_PART(u.email, '@', 1),
          'Sahwa User'
        ) AS display_name,
        COALESCE(SUM(h.streak) * 10, 0) +
          COALESCE(COUNT(uc.id) FILTER (WHERE uc.completed = true), 0) * 50 AS total_points,
        COALESCE(MAX(h.streak), 0) AS current_streak,
        COALESCE(COUNT(uc.id) FILTER (WHERE uc.completed = true), 0) AS completed_challenges,
        u.profile_image_url AS avatar_url
      FROM users u
      LEFT JOIN habits h ON h.user_id = u.id
      LEFT JOIN user_challenges uc ON uc.user_id = u.id
      GROUP BY u.id, u.first_name, u.last_name, u.email, u.profile_image_url
      ORDER BY total_points DESC
      LIMIT 50
    `);

    const rows = (result as any).rows ?? result;

    const leaderboard = (rows as any[]).map((row, i) => ({
      rank: i + 1,
      userId: String(row.id),
      displayName: String(row.display_name),
      totalPoints: Number(row.total_points),
      currentStreak: Number(row.current_streak),
      completedChallenges: Number(row.completed_challenges),
      avatarUrl: row.avatar_url ?? null,
    }));

    res.json(leaderboard);
  } catch (err) {
    req.log.error({ err }, "Failed to get leaderboard");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
