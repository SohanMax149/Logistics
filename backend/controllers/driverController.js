import driverModel from "../models/driverModel.js";
import vehicleModel from "../models/vehicleModel.js";

// Register a new driver
export const registerDriver = async (req, res) => {
  try {
    const { name, email, password, phone, licenseNumber, vehicleType, vehicleNumber } = req.body;

    const existingDriver = await driverModel.findOne({ email });
    if (existingDriver) {
      return res.status(400).json({ message: "Driver already exists" });
    }

    const newDriver = await driverModel.create({
      name,
      email,
      password,
      phone,
      licenseNumber,
      vehicleType,
      vehicleNumber,
    });

    // Auto-link vehicles
    await vehicleModel.updateMany(
      { vehicleNumber },
      { $set: { driver: newDriver._id } }
    );

    res.status(201).json({
      message: "Driver registered successfully",
      driver: newDriver,
    });
  } 
  catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Login driver (optional, can be removed if not needed)
export const loginDriver = async (req, res) => {
  try {
    const { email, password } = req.body;
    const driver = await driverModel.findOne({ email }).select("+password");

    if (driver && (await driver.matchPassword(password))) {
      res.json({
        _id: driver._id,
        name: driver.name,
        email: driver.email,
        phone: driver.phone,
        licenseNumber: driver.licenseNumber,
        vehicleType: driver.vehicleType,
        vehicleNumber: driver.vehicleNumber,
        rating: driver.rating,
        isAvailable: driver.isAvailable,
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } 
  catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all drivers
export const getAllDrivers = async (req, res) => {
  try {
    const drivers = await driverModel.find();
    res.json(drivers);
  } 
  catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get driver by ID
export const getDriverById = async (req, res) => {
  try {
    const driver = await driverModel.findById(req.params.id);
    if (!driver) return res.status(404).json({ message: "Driver not found" });

    res.json(driver);
  } 
  catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get driver profile by ID (since no login, provide ID in query or params)
export const getDriverProfile = async (req, res) => {
  try {
    const { id } = req.query; // optional query param
    const driverId = id || req.params.id;
    if (!driverId) return res.status(400).json({ message: "Driver ID required" });

    const driver = await driverModel.findById(driverId);
    if (!driver) return res.status(404).json({ message: "Driver not found" });

    res.json(driver);
  } 
  catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update driver
export const updateDriver = async (req, res) => {
  try {
    const driver = await driverModel.findById(req.params.id);
    if (!driver) return res.status(404).json({ message: "Driver not found" });

    driver.name = req.body.name || driver.name;
    driver.email = req.body.email || driver.email;
    driver.phone = req.body.phone || driver.phone;
    driver.licenseNumber = req.body.licenseNumber || driver.licenseNumber;
    driver.vehicleType = req.body.vehicleType || driver.vehicleType;
    driver.vehicleNumber = req.body.vehicleNumber || driver.vehicleNumber;
    driver.isAvailable = req.body.isAvailable ?? driver.isAvailable;
    driver.tripsDone = req.body.tripsDone ?? driver.tripsDone;

    const updatedDriver = await driver.save();
    res.json(updatedDriver);
  } 
  catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete driver
export const deleteDriver = async (req, res) => {
  try {
    const driver = await driverModel.findById(req.params.id);
    if (!driver) return res.status(404).json({ message: "Driver not found" });

    await driver.deleteOne();
    res.json({ message: "Driver removed successfully" });
  } 
  catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update availability
export const updateAvailability = async (req, res) => {
  try {
    const driver = await driverModel.findById(req.params.id);
    if (!driver) return res.status(404).json({ message: "Driver not found" });

    driver.isAvailable = req.body.isAvailable ?? driver.isAvailable;
    await driver.save();
    res.json({ message: "Availability updated", isAvailable: driver.isAvailable });
  } 
  catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all available drivers
export const getAvailableDrivers = async (req, res) => {
  try {
    const drivers = await driverModel.find({ isAvailable: true });
    res.json(drivers);
  } 
  catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Update driver live location
export const updateDriverLocation = async (req, res) => {
  try {
    const { driverId } = req.params;
    const { latitude, longitude } = req.body;

    if (latitude === undefined || longitude === undefined) {
      return res.status(400).json({ message: "Latitude and longitude are required" });
    }

    const driver = await driverModel.findById(driverId);
    if (!driver) return res.status(404).json({ message: "Driver not found" });

    driver.location = { latitude, longitude, lastUpdated: new Date() };
    await driver.save();

    res.json({ message: "Driver location updated", location: driver.location });
  } 
  catch (error) {
    console.error("Update driver location error:", error);
    res.status(500).json({ message: error.message });
  }
};

//Get driver location
export const getDriverLocation = async (req, res) => {
  try {
    const { driverId } = req.params;
    const driver = await driverModel.findById(driverId).select("name phone location");
    if (!driver) return res.status(404).json({ message: "Driver not found" });

    res.json(driver);
  } 
  catch (error) {
    console.error("Get driver location error:", error);
    res.status(500).json({ message: error.message });
  }
};