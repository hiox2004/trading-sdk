import { Router } from "express";
import { instruments } from "./store";

const router = Router();

router.get("/", (req, res) => {
  res.json(instruments);
});

export default router;
