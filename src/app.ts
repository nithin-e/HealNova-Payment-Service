import express from "express";
import cors from "cors";
import morgan from "morgan";
import bodyParser from "body-parser";
import { handleStripeWebhook } from "./controllers/payment.controller";
import paymentRouter from "./routes/payment.routes";

const app = express();

app.use(cors());
app.use(morgan("dev"));

// ✅ Mount the webhook route BEFORE express.json()
app.post(
  "/webhook",
  bodyParser.raw({ type: "application/json" }),
  handleStripeWebhook
);

// ✅ Use JSON parsing for all other routes
app.use(express.json());

// ✅ Mount your router for other endpoints (if any)
app.use("/", paymentRouter);

export default app;
