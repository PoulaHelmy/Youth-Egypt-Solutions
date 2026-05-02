import { Router } from "express";
import { db } from "@workspace/db";
import { focusSessionsTable } from "@workspace/db";
import { sql } from "drizzle-orm";
import { LogFocusSessionBody } from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

const router = Router();

async function getTodayStats(userId: string) {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const sessions = await db
    .select()
    .from(focusSessionsTable)
    .where(sql`${focusSessionsTable.userId} = ${userId} AND ${focusSessionsTable.completedAt} >= ${startOfDay}`);
  return {
    sessionsToday: sessions.length,
    minutesToday: sessions.reduce((s, fs) => s + fs.durationMinutes, 0),
  };
}

router.get("/focus-sessions/today", requireAuth, async (req, res) => {
  try {
    const stats = await getTodayStats(req.user!.id);
    res.json(stats);
  } catch (err) {
    req.log.error({ err }, "Failed to get today's focus sessions");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/focus-sessions", requireAuth, async (req, res) => {
  try {
    const parsed = LogFocusSessionBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten() });
      return;
    }
    await db.insert(focusSessionsTable).values({
      userId: req.user!.id,
      durationMinutes: parsed.data.durationMinutes,
    });
    const stats = await getTodayStats(req.user!.id);
    res.status(201).json(stats);
  } catch (err) {
    req.log.error({ err }, "Failed to log focus session");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
