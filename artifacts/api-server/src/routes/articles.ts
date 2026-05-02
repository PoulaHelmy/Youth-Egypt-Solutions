import { Router } from "express";
import { db } from "@workspace/db";
import { articlesTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import { GetArticleParams, ListArticlesQueryParams } from "@workspace/api-zod";

const router = Router();

router.get("/articles", async (req, res) => {
  try {
    const parsed = ListArticlesQueryParams.safeParse(req.query);
    const category = parsed.success ? parsed.data.category : undefined;
    const articles = category
      ? await db.select().from(articlesTable).where(sql`${articlesTable.category} = ${category}`)
      : await db.select().from(articlesTable);
    res.json(articles);
  } catch (err) {
    req.log.error({ err }, "Failed to list articles");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/articles/:id", async (req, res) => {
  try {
    const { id } = GetArticleParams.parse({ id: Number(req.params.id) });
    const [article] = await db.select().from(articlesTable).where(eq(articlesTable.id, id));
    if (!article) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    res.json(article);
  } catch (err) {
    req.log.error({ err }, "Failed to get article");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
