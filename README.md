# Bajaj Broking Trading API SDK (In-Memory)

## Overview
This project implements a simplified trading backend along with a wrapper SDK,
simulating the core workflows of an online stock broking platform (similar to
Bajaj Broking–style systems).

The backend exposes REST APIs for trading operations, and a TypeScript SDK
wraps these APIs to provide a clean, programmatic interface for clients.

No real market connectivity is used. All data is stored in memory.

---

## Features
- Fetch tradable instruments
- Place BUY / SELL orders
- Support for MARKET and LIMIT orders
- Order lifecycle simulation (NEW → EXECUTED)
- Trade generation on execution
- Portfolio holdings calculation
- TypeScript SDK wrapper for API consumption
- Centralized error handling

---

## Tech Stack
- Node.js (v18)
- TypeScript
- Express
- In-memory Map-based storage
- Axios (SDK HTTP client)

---

## Project Structure
src/
├── server.ts # App entry point
├── store.ts # In-memory data store
├── types.ts # Type definitions
├── error.ts # Custom API error class
├── instruments.ts # Instrument APIs
├── orders.ts # Order APIs
├── trades.ts # Trade APIs
├── portfolio.ts # Portfolio APIs
├── sdk.ts # Trading SDK wrapper
└── sdk-demo.ts # SDK usage example

yaml


## Setup & Run

1. Install Dependencies
npm install

2. Run Server (Development)
npm run dev

Or build & run manually:
tsc
node dist/server.js

## Server URL
http://localhost:3000

## 📡 API Endpoints
Get Instruments
GET /api/v1/instruments

## Place Order
POST /api/v1/orders

## Example Request
{
  "symbol": "TCS",
  "side": "BUY",
  "type": "MARKET",
  "quantity": 5
}

## Get Order Status
GET /api/v1/orders/{orderId}

## Get Trades
GET /api/v1/trades

## Get Portfolio
GET /api/v1/portfolio

## 🧩 SDK Usage
Initialize SDK
import { TradingSDK } from "./sdk";

const sdk = new TradingSDK("http://localhost:3000/api/v1");

## Example Workflow
await sdk.getInstruments();

const order = await sdk.placeOrder({
  symbol: "TCS",
  side: "BUY",
  type: "MARKET",
  quantity: 5
});

await sdk.getOrderStatus(order.orderId);
await sdk.getTrades();
await sdk.getPortfolio();

## ▶️ SDK Demo

A runnable demo is provided:

npx ts-node src/sdk-demo.ts

Demo Covers

Fetching instruments

Placing an order

Checking order status

Fetching trades

Fetching portfolio holdings

## ⚙️ Assumptions

Single user system

Immediate order execution

No real exchange or market data

In-memory storage (data resets on restart)

## 📝 Notes

This project is designed to demonstrate:

Backend system design

REST API structure

Trading domain fundamentals

SDK abstraction patterns

It is not intended for production use.

👤 Author

Meher
hiox2004

