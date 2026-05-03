import { Router } from "express";
import { db } from "@workspace/db";
import { focusSessionsTable } from "@workspace/db";
import { sql } from "drizzle-orm";
import { LogFocusSessionBody } from "@workspace/api-zod";

const GUEST_USER_ID = "guest-user";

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

router.get("/focus-sessions/today", async (req, res) => {
  try {
    const stats = await getTodayStats(GUEST_USER_ID);
    res.json(stats);
  } catch (err) {
    req.log.error({ err }, "Failed to get today's focus sessions");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/focus-sessions", async (req, res) => {
  try {
    const parsed = LogFocusSessionBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten() });
      return;
    }
    await db.insert(focusSessionsTable).values({
      userId: GUEST_USER_ID,
      durationMinutes: parsed.data.durationMinutes,
    });
    const stats = await getTodayStats(GUEST_USER_ID);
    res.status(201).json(stats);
  } catch (err) {
    req.log.error({ err }, "Failed to log focus session");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
