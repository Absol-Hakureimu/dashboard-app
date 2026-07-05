import { Router } from "express";
import { listTopCoins, getHistory } from "../controllers/coins.controller";

const router = Router();

router.get("/", listTopCoins);
router.get("/:coinId/history", getHistory);

export default router;
