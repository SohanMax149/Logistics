import vehicleModel from "../models/vehicleModel.js";

// Add a new vehicle
export const addVehicle = async (req, res) => {
  try {
    const { driver, vehicleType, vehicleNumber, capacity, insuranceValidTill, rcBookNumber } = req.body;

    if (!vehicleType || !vehicleNumber || !capacity) {
      return res.status(400).json({ message: "Please provide all required fields" });
    }

    const vehicleExists = await vehicleModel.findOne({ vehicleNumber });
    if (vehicleExists) {
      return res.status(400).json({ message: "Vehicle already exists with this number" });
    }

    const vehicle = await vehicleModel.create({
      driver,
      vehicleType,
      vehicleNumber,
      capacity,
      insuranceValidTill,
      rcBookNumber,
    });
    res.status(201).json(vehicle);
  } catch (error) {
    console.error("Add Vehicle Error:", error);
    res.status(500).json({ message: "Server error while adding vehicle" });
  }
};

// Get all vehicles
export const getAllVehicles = async (req, res) => {
  try {
    const vehicles = await vehicleModel.find().populate("driver", "name email phone");
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get vehicles by driverId
export const getDriverVehicles = async (req, res) => {
  try {
    const { driverId } = req.params;
    if (!driverId) return res.status(400).json({ message: "DriverId is required" });

    const vehicles = await vehicleModel.find({ driver: driverId });
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching driver vehicles" });
  }
};

// Update vehicle
export const updateVehicle = async (req, res) => {
  try {
    const vehicle = await vehicleModel.findById(req.params.id);
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });

    Object.assign(vehicle, req.body);
    const updatedVehicle = await vehicle.save();

    res.json(updatedVehicle);
  } catch (error) {
    res.status(500).json({ message: "Server error while updating vehicle" });
  }
};

// Delete vehicle
export const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await vehicleModel.findById(req.params.id);
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });

    await vehicle.deleteOne();
    res.json({ message: "Vehicle removed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error while deleting vehicle" });
  }
};

// Get all available vehicles
export const getAvailableVehicles = async (req, res) => {
  try {
    const vehicles = await vehicleModel.find({ isAvailable: true }).populate("driver", "name phone");
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching available vehicles" });
  }
};