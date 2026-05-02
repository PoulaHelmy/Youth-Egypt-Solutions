import { Router } from "express";
import { db } from "@workspace/db";
import { habitsTable, habitCompletionsTable } from "@workspace/db";
import { eq, sql, and } from "drizzle-orm";
import { CreateHabitBody, UpdateHabitBody, GetHabitParams, CompleteHabitParams } from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

type HabitCategory = "focus" | "health" | "social" | "learning" | "mindfulness" | "offline";
type HabitFrequency = "daily" | "weekly";

const router = Router();

router.get("/habits", requireAuth, async (req, res) => {
  try {
    const userId = req.user!.id;
    const habits = await db.select().from(habitsTable).where(eq(habitsTable.userId, userId));
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const completionsToday = await db
      .select()
      .from(habitCompletionsTable)
      .where(sql`${habitCompletionsTable.completedAt} >= ${startOfDay}`);
    const completedTodayIds = new Set(completionsToday.map((c) => c.habitId));
    const result = habits.map((h) => ({ ...h, completedToday: completedTodayIds.has(h.id) }));
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to list habits");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/habits", requireAuth, async (req, res) => {
  try {
    const parsed = CreateHabitBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten() });
      return;
    }
    const [habit] = await db
      .insert(habitsTable)
      .values({ ...parsed.data, userId: req.user!.id, category: parsed.data.category as HabitCategory })
      .returning();
    res.status(201).json({ ...habit, completedToday: false });
  } catch (err) {
    req.log.error({ err }, "Failed to create habit");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/habits/:id", requireAuth, async (req, res) => {
  try {
    const { id } = GetHabitParams.parse({ id: Number(req.params.id) });
    const [habit] = await db
      .select()
      .from(habitsTable)
      .where(and(eq(habitsTable.id, id), eq(habitsTable.userId, req.user!.id)));
    if (!habit) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const [completion] = await db
      .select()
      .from(habitCompletionsTable)
      .where(sql`${habitCompletionsTable.habitId} = ${id} AND ${habitCompletionsTable.completedAt} >= ${startOfDay}`);
    res.json({ ...habit, completedToday: !!completion });
  } catch (err) {
    req.log.error({ err }, "Failed to get habit");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/habits/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const parsed = UpdateHabitBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten() });
      return;
    }
    const { category: rawCategory, frequency: rawFrequency, ...restData } = parsed.data;
    const setData = {
      ...restData,
      ...(rawCategory !== undefined && { category: rawCategory as HabitCategory }),
      ...(rawFrequency !== undefined && { frequency: rawFrequency as HabitFrequency }),
    };
    const [habit] = await db
      .update(habitsTable)
      .set(setData)
      .where(and(eq(habitsTable.id, id), eq(habitsTable.userId, req.user!.id)))
      .returning();
    if (!habit) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    res.json({ ...habit, completedToday: false });
  } catch (err) {
    req.log.error({ err }, "Failed to update habit");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/habits/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db
      .delete(habitsTable)
      .where(and(eq(habitsTable.id, id), eq(habitsTable.userId, req.user!.id)));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Failed to delete habit");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/habits/:id/complete", requireAuth, async (req, res) => {
  try {
    const { id } = CompleteHabitParams.parse({ id: Number(req.params.id) });
    const [habit] = await db
      .select()
      .from(habitsTable)
      .where(and(eq(habitsTable.id, id), eq(habitsTable.userId, req.user!.id)));
    if (!habit) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    const [completion] = await db
      .insert(habitCompletionsTable)
      .values({ habitId: id })
      .returning();
    await db
      .update(habitsTable)
      .set({ streak: sql`${habitsTable.streak} + 1` })
      .where(eq(habitsTable.id, id));
    res.json(completion);
  } catch (err) {
    req.log.error({ err }, "Failed to complete habit");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/habits/:id/completions", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [habit] = await db
      .select()
      .from(habitsTable)
      .where(and(eq(habitsTable.id, id), eq(habitsTable.userId, req.user!.id)));
    if (!habit) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    const completions = await db
      .select()
      .from(habitCompletionsTable)
      .where(eq(habitCompletionsTable.habitId, id));
    res.json(completions);
  } catch (err) {
    req.log.error({ err }, "Failed to list habit completions");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
