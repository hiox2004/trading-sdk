import { Router } from "express";
import { instruments, orders, trades, portfolio, generateId } from "./store";
import { Order } from "./types";
import { ApiError } from "./error";

const router = Router();

router.post("/", (req, res,next) => {
  try {
    const { symbol, side, type, quantity, price } = req.body;
    if (quantity <= 0) {
      throw new ApiError(400, "Quantity must be greater than 0");
    }
    if (!symbol || !side || !type) {
      return res.status(400).json({ error: "Invalid order" });
    }
    if (type === "LIMIT" && !price) {
      throw new ApiError(400, "Price required for LIMIT order");
    }
    const instrument = instruments.find((i) => i.symbol === symbol);
    if (!instrument) {
      return res.status(404).json({ error: "Instrument not found" });
    }

    const order: Order = {
      orderId: generateId(),
      symbol,
      side,
      type,
      quantity,
      status: "NEW",
    };
    orders.set(order.orderId, order);
    const execPrice = type === "MARKET" ? instrument.lastTradedPrice : price;
    order.status = "EXECUTED";
    order.price = execPrice;
    trades.push({
      tradeId: generateId(),
      orderId: order.orderId,
      symbol,
      quantity,
      price: execPrice,
    });
    const holding = portfolio.get(symbol) || {
      symbol,
      quantity: 0,
      averagePrice: 0,
    };
    holding.quantity += side === "BUY" ? quantity : -quantity;
    holding.averagePrice = execPrice;
    portfolio.set(symbol, holding);
    res.status(201).json(order);


  } catch (err) {
    next(err);
  }
});

router.get("/:id", (req, res) => {
  const order = orders.get(req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json(order);
});

export default router;
