import express from "express";
import {
  registerDriver,
  loginDriver,
  getAllDrivers,
  getDriverById,
  updateDriver,
  deleteDriver,
  updateAvailability,
  getAvailableDrivers,
  getDriverProfile,
  updateDriverLocation,
  getDriverLocation,
} from "../controllers/driverController.js";

const router = express.Router();

// Public routes
router.post("/register", registerDriver);
router.post("/login", loginDriver);

// Get drivers
router.get("/", getAllDrivers);
router.get("/profile", getDriverProfile);
router.get("/available/list", getAvailableDrivers);
router.get("/:id", getDriverById);

// Update/Delete
router.put("/:id", updateDriver);
router.delete("/:id", deleteDriver);
router.put("/:id/availability", updateAvailability);

//Tracking routes
router.put("/:driverId/location", updateDriverLocation); // update location
router.get("/:driverId/location", getDriverLocation);   // fetch location

export default router;