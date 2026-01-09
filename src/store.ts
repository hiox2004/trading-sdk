import crypto from "crypto";
import { Instrument, Order, Trade, PortfolioHolding } from "./types";

export const instruments: Instrument[] = [
  { symbol: "TCS", exchange: "NSE", instrumentType: "EQ", lastTradedPrice: 3500 },
  { symbol: "INFY", exchange: "NSE", instrumentType: "EQ", lastTradedPrice: 1500 }
];
  
export const orders = new Map<string, Order>();
export const trades: Trade[] = [];
export const portfolio = new Map<string, PortfolioHolding>();


// using inbuild uuid function 
export const generateId = () => crypto.randomUUID();
