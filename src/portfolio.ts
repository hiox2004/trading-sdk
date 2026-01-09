import { Router } from "express";
import { portfolio } from "./store";

const router = Router();

router.get("/", (_, res) => {
  res.json(Array.from(portfolio.values()));
});

export default router;
