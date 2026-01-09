export type OrderSide = "BUY" | "SELL";
export type OrderType = "MARKET" | "LIMIT";
export type OrderStatus = "NEW" | "EXECUTED";

export interface Instrument {
  symbol: string; 
  exchange: string;
  instrumentType: string;
  lastTradedPrice: number;
}

export interface Order {
  orderId: string;
  symbol: string;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  price?: number;
  status: OrderStatus;
}

export interface Trade {
  tradeId: string;
  orderId: string;
  symbol: string;
  quantity: number;
  price: number;
}

export interface PortfolioHolding {
  symbol: string;
  quantity: number;
  averagePrice: number;
}
