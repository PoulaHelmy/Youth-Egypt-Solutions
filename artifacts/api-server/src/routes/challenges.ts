import { Router } from "express";
import { db } from "@workspace/db";
import { challengesTable, userChallengesTable } from "@workspace/db";
import { eq, sql, and } from "drizzle-orm";
import {
  GetChallengeParams,
  JoinChallengeBody,
  UpdateChallengeProgressBody,
  UpdateChallengeProgressParams,
} from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

const router = Router();

router.get("/challenges", async (req, res) => {
  try {
    const challenges = await db.select().from(challengesTable);
    res.json(challenges);
  } catch (err) {
    req.log.error({ err }, "Failed to list challenges");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/challenges/:id", async (req, res) => {
  try {
    const { id } = GetChallengeParams.parse({ id: Number(req.params.id) });
    const [challenge] = await db.select().from(challengesTable).where(eq(challengesTable.id, id));
    if (!challenge) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    res.json(challenge);
  } catch (err) {
    req.log.error({ err }, "Failed to get challenge");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/user-challenges", requireAuth, async (req, res) => {
  try {
    const userId = req.user!.id;
    const userChallenges = await db
      .select()
      .from(userChallengesTable)
      .where(eq(userChallengesTable.userId, userId));
    const result = await Promise.all(
      userChallenges.map(async (uc) => {
        const [challenge] = await db
          .select()
          .from(challengesTable)
          .where(eq(challengesTable.id, uc.challengeId));
        return { ...uc, challenge };
      })
    );
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to list user challenges");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/user-challenges", requireAuth, async (req, res) => {
  try {
    const parsed = JoinChallengeBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten() });
      return;
    }
    const { challengeId } = parsed.data;
    const userId = req.user!.id;
    const [userChallenge] = await db
      .insert(userChallengesTable)
      .values({ challengeId, userId })
      .returning();
    await db
      .update(challengesTable)
      .set({ participantsCount: sql`${challengesTable.participantsCount} + 1` })
      .where(eq(challengesTable.id, challengeId));
    const [challenge] = await db
      .select()
      .from(challengesTable)
      .where(eq(challengesTable.id, challengeId));
    res.status(201).json({ ...userChallenge, challenge });
  } catch (err) {
    req.log.error({ err }, "Failed to join challenge");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/user-challenges/:id/progress", requireAuth, async (req, res) => {
  try {
    const { id } = UpdateChallengeProgressParams.parse({ id: Number(req.params.id) });
    const parsed = UpdateChallengeProgressBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten() });
      return;
    }
    const { progressDays } = parsed.data;
    const [existing] = await db
      .select()
      .from(userChallengesTable)
      .where(and(eq(userChallengesTable.id, id), eq(userChallengesTable.userId, req.user!.id)));
    if (!existing) {
      res.status(404).json({ error: "Not found" });
      return;
    }

    const [challenge] = await db
      .select()
      .from(challengesTable)
      .where(eq(challengesTable.id, existing.challengeId));
    const completed = challenge ? progressDays >= challenge.durationDays : false;

    const [updated] = await db
      .update(userChallengesTable)
      .set({ progressDays, completed })
      .where(eq(userChallengesTable.id, id))
      .returning();
    res.json({ ...updated, challenge });
  } catch (err) {
    req.log.error({ err }, "Failed to update challenge progress");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
