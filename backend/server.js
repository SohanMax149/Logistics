import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectDB } from "./config/db.js";

import userRouter from "./routes/userRoute.js";
import bookingRouter from "./routes/bookingRoute.js";
import driverRouter from "./routes/driverRoute.js";
import vehicleRouter from "./routes/vehicleRoute.js";
import statsRouter from "./routes/statsRoute.js";
import paymentRouter from "./routes/paymentRoute.js";
import webhookRouter from "./routes/webhookRoute.js";

const app = express();

// --- Stripe Webhook must come before express.json() ---
app.use("/api/payment", webhookRouter); 

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", userRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/drivers", driverRouter);
app.use("/api/vehicles", vehicleRouter);
app.use("/api/stats", statsRouter);
app.use("/api/payment", paymentRouter);

const PORT = process.env.PORT || 4000;

// Start server
app.listen(PORT, () => {
  connectDB();
  console.log(`Server running on port ${PORT}`);
});