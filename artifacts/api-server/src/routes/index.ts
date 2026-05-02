import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import dashboardRouter from "./dashboard";
import habitsRouter from "./habits";
import challengesRouter from "./challenges";
import articlesRouter from "./articles";
import leaderboardRouter from "./leaderboard";
import subscriptionsRouter from "./subscriptions";
import focusSessionsRouter from "./focusSessions";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(dashboardRouter);
router.use(habitsRouter);
router.use(challengesRouter);
router.use(articlesRouter);
router.use(leaderboardRouter);
router.use(subscriptionsRouter);
router.use(focusSessionsRouter);

export default router;
