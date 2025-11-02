import express from "express";
import bodyParser from 'body-parser';
import { handleStripeWebhook } from "../controllers/payment.controller";

const paymentRouter = express.Router();

paymentRouter.post(
  "/webhook",
  bodyParser.raw({ type: "application/json" }),
  handleStripeWebhook
);

export default paymentRouter;
