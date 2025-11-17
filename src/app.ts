import express from "express";
import cors from "cors";
import morgan from "morgan";
import bodyParser from "body-parser";
import { handleStripeWebhook } from "./controllers/payment.controller";
import paymentRouter from "./routes/payment.routes";

const app = express();

app.use(cors());
app.use(morgan("dev"));

app.post(
  "/webhook",
  bodyParser.raw({ type: "application/json" }),
  handleStripeWebhook
);

app.use(express.json());

app.use("/", paymentRouter);

export default app;
