import express from "express";
import instrumentRoutes from "./instruments";
import orderRoutes from "./orders";
import tradeRoutes from "./trades";
import portfolioRoutes from "./portfolio";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(express.json());

app.use("/api/v1/instruments", instrumentRoutes);
app.use("/api/v1/orders", orderRoutes);
app.use("/api/v1/trades", tradeRoutes);
app.use("/api/v1/portfolio", portfolioRoutes);
app.use((err: any, _req: any, res: any, _next: any) => {
  const status = err.status || 500;
  res.status(status).json({ error: err.message || "Internal Server Error" });
});

const PORT = process.env.PORT || 3000;

const startServer = () => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
};

startServer();
