import express from "express";
import {
  createBooking, getUserBookings, getDriverBookings,
  updateBookingStatus, getBookingById, getAllBookings,
  updateBooking, deleteBooking, getBookingLocation
} from "../controllers/bookingController.js";
import { protect } from "../middleware/auth.js";

const bookingRouter = express.Router();

// Protect createBooking route
bookingRouter.post("/", protect, createBooking);

// Other CRUD routes (no login required for viewing)
bookingRouter.get("/", getAllBookings);
bookingRouter.get("/user/:userId", getUserBookings);
bookingRouter.get("/driver/:driverId", getDriverBookings);
bookingRouter.get("/:id", getBookingById);
bookingRouter.put("/:id/status", updateBookingStatus);
bookingRouter.put("/:id", updateBooking);
bookingRouter.delete("/:id", deleteBooking);

// Live tracking
bookingRouter.get("/:id/location", getBookingLocation);

export default bookingRouter;
