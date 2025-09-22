import express from "express";
import {
  addVehicle,
  getAllVehicles,
  getDriverVehicles,
  updateVehicle,
  deleteVehicle,
  getAvailableVehicles,
} from "../controllers/vehicleController.js";

const router = express.Router();

// All routes are now public
router.post("/addVehicle", addVehicle);
router.get("/getAllVehicles", getAllVehicles);
router.get("/driver/:driverId", getDriverVehicles);
router.put("/:id", updateVehicle);
router.delete("/:id", deleteVehicle);
router.get("/available", getAvailableVehicles);

export default router;