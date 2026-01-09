import { TradingSDK } from "./sdk";

const sdk = new TradingSDK("http://localhost:3000/api/v1");

async function run() {
  const instruments = await sdk.getInstruments();
  console.log("Instruments:", instruments);

  const order = await sdk.placeOrder({
    symbol: "TCS",
    side: "BUY",
    type: "MARKET",
    quantity: 5
  });
  console.log("Order:", order);

  const status = await sdk.getOrderStatus(order.orderId);
  console.log("Order Status:", status);

  const trades = await sdk.getTrades();
  console.log("Trades:", trades);

  const portfolio = await sdk.getPortfolio();
  console.log("Portfolio:", portfolio);
}

run();
