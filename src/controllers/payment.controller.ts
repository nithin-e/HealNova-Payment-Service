import { Request, Response } from "express";
import Stripe from "stripe";
import { getChannel } from "../config/rabbitmq.config";
import dotenv from "dotenv";
dotenv.config(); 





const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2025-10-29.clover", 
});


export const handleStripeWebhook = async (req: Request, res: Response) => {
  try {

    console.log('hitting the req++++++++++');
    
    const signature = req.headers["stripe-signature"];
    const rawBody = req.body;

    const event = stripe.webhooks.constructEvent(
      rawBody,
      signature!,
      process.env.STRIPE_WEBHOOK_SECRET as string
    );

    if (event.type !== "checkout.session.completed") {
      return res.status(200).json({ received: true });
    }

    const session = event.data.object as Stripe.Checkout.Session;
    const payload = {
      type: session.metadata?.type,
      data: session,
    };

    const channel = getChannel();
    const exchange = "healNova";

    await channel.assertExchange(exchange, "topic", { durable: true });

    const routingKey =
      session.metadata?.type === "appointment"
        ? "payment.appointment"
        : "payment.user";

    channel.publish(exchange, routingKey, Buffer.from(JSON.stringify(payload)));

    console.log(`✅ Published event: ${routingKey}`);
    res.status(200).json({ success: true });
  } catch (err:any) {
    console.error("❌ Webhook error:", err.message);
    res.status(500).json({ error: err.message });
  }
};
