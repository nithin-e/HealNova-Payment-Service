import dotenv from "dotenv";
import app from "./app";
import { connectRabbitMQ } from "./config/rabbitmq.config";

dotenv.config();

const PORT = process.env.PORT || 9000;

const startServer = async () => {
  try {
    await connectRabbitMQ(process.env.RABBIT_URL as string);
    app.listen(PORT, () => {
      console.log(`🚀 Payment Service running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start Payment Service:", error);
  }
};

startServer();
