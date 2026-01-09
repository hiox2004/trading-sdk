import axios from "axios";

export class TradingSDK {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async getInstruments() {
    const res = await axios.get(`${this.baseUrl}/instruments`);
    return res.data;
  }

  async placeOrder(order: {
    symbol: string;
    side: "BUY" | "SELL";
    type: "MARKET" | "LIMIT";
    quantity: number;
    price?: number;
  }) {
    const res = await axios.post(`${this.baseUrl}/orders`, order);
    return res.data;
  }

  async getOrderStatus(orderId: string) {
    const res = await axios.get(`${this.baseUrl}/orders/${orderId}`);
    return res.data;
  }

  async getTrades() {
    const res = await axios.get(`${this.baseUrl}/trades`);
    return res.data;
  }

  async getPortfolio() {
    const res = await axios.get(`${this.baseUrl}/portfolio`);
    return res.data;
  }
}
