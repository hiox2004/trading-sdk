import { Router } from "express";
import { trades } from "./store";

const router = Router();

router.get("/", (req, res) => {
  res.json(trades);
});


export default router;
