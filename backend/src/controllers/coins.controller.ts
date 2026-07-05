import { Request, Response, NextFunction } from "express";
import { getTopCoins, getCoinHistory } from "../services/coingecko.service";

export async function listTopCoins(req: Request, res: Response, next: NextFunction) {
  try {
    const limit = Number(req.query.limit) || 20;
    const coins = await getTopCoins(limit);
    return res.json({ coins });
  } catch (error) {
    next(error);
  }
}

export async function getHistory(req: Request, res: Response, next: NextFunction) {
  try {
    const { coinId } = req.params;
    const days = Number(req.query.days) || 7;
    const history = await getCoinHistory(coinId, days);
    return res.json({ history });
  } catch (error) {
    next(error);
  }
}
