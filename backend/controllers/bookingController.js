import mongoose from "mongoose";
import Booking from "../models/bookingModel.js";
import driverModel from "../models/driverModel.js";
import Vehicle from "../models/vehicleModel.js";

// Fuel & Maintenance Helpers
const calculateFuelCost = (distance, vehicleType) => {
  if (!distance) return 0;
  const rates = { "Mini Truck": 12, "Truck": 25, "Van": 15, "Small Van": 13, "Container": 40 };
  return distance * (rates[vehicleType] || 10);
};

const calculateMaintenanceCost = (distance, vehicleType) => {
  if (!distance) return 0;
  const rates = { "Mini Truck": 2, "Truck": 5, "Van": 3, "Small Van": 2.5, "Container": 8 };
  return distance * (rates[vehicleType] || 2);
};

// CRUD
// CREATE BOOKING
export const createBooking = async (req, res) => {
  try {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ message: "Login required to create booking" });

    const { pickupLocation, dropLocation, date, time, vehicle, price, status, paymentStatus, distance = 0, rating } = req.body;
    const vehicleData = await Vehicle.findById(vehicle);
    if (!vehicleData) return res.status(404).json({ message: "Vehicle not found" });

    // Auto-assign driver based on pickup city and vehicle type
    const pickupCity = pickupLocation.split(",")[0].trim();
    let driver = await driverModel.findOne({
      city: pickupCity,
      vehicleTypes: vehicleData.vehicleType,
      isAvailable: true
    });

    if (driver) {
      driver.isAvailable = false; // mark driver as booked
      await driver.save();
    }

    const booking = await Booking.create({
      user: userId,
      driver: driver?._id || null,
      vehicle,
      pickupLocation,
      dropLocation,
      date,
      time,
      price,
      status,
      paymentStatus,
      distance,
      rating,
      fuelCost: calculateFuelCost(distance, vehicleData.vehicleType),
      maintenanceCost: calculateMaintenanceCost(distance, vehicleData.vehicleType),
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE BOOKING
export const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    const {
      pickupLocation,
      dropLocation,
      date,
      time,
      price,
      status,
      paymentStatus,
      driverId,
      vehicle: vehicleId,
      distance,
      rating
    } = req.body;

    let isPickupOrVehicleChanged = false;

    if (pickupLocation && pickupLocation !== booking.pickupLocation) {
      booking.pickupLocation = pickupLocation;
      isPickupOrVehicleChanged = true;
    }
    if (dropLocation) booking.dropLocation = dropLocation;
    if (date) booking.date = date;
    if (time) booking.time = time;
    if (price) booking.price = price;
    if (status) booking.status = status;
    if (paymentStatus) booking.paymentStatus = paymentStatus;
    if (driverId) booking.driver = driverId;
    if (vehicleId && vehicleId != booking.vehicle.toString()) {
      booking.vehicle = vehicleId;
      isPickupOrVehicleChanged = true;
    }
    if (distance !== undefined) booking.distance = distance;
    if (rating !== undefined) booking.rating = rating;

    //Update fuel & maintenance costs if distance or vehicle changed
    if (distance !== undefined || vehicleId) {
      const vehicleData = vehicleId ? await Vehicle.findById(vehicleId) : await Vehicle.findById(booking.vehicle);
      booking.fuelCost = calculateFuelCost(distance || booking.distance, vehicleData.vehicleType);
      booking.maintenanceCost = calculateMaintenanceCost(distance || booking.distance, vehicleData.vehicleType);
    }

    //Auto-assign driver if pickup city or vehicle changed and driverId not manually set
    if (isPickupOrVehicleChanged && !driverId) {
      const vehicleData = await Vehicle.findById(booking.vehicle);
      const pickupCity = booking.pickupLocation.split(",")[0].trim();

      // Release old driver
      if (booking.driver) {
        const oldDriver = await driverModel.findById(booking.driver);
        if (oldDriver) {
          oldDriver.isAvailable = true;
          await oldDriver.save();
        }
      }

      const driver = await driverModel.findOne({
        city: pickupCity,
        vehicleTypes: vehicleData.vehicleType,
        isAvailable: true
      });

      if (driver) {
        booking.driver = driver._id;
        driver.isAvailable = false;
        await driver.save();
      } else {
        booking.driver = null;
      }
    }

    //Increment tripsDone when booking is marked completed
    if (status === "Completed" && !booking.completedAt) {
      booking.completedAt = new Date();
      if (booking.driver) {
        const driver = await driverModel.findById(booking.driver);
        if (driver) {
          driver.isAvailable = true;
          driver.tripsDone = (driver.tripsDone || 0) + 1; // increment trips
          await driver.save();
        }
      }
    }

    await booking.save();

    res.json(
      await Booking.findById(booking._id)
        .populate("user", "name email phone")
        .populate("driver", "name phone tripsDone")
        .populate("vehicle", "vehicleType vehicleNumber")
    );
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//UPDATE BOOKING STATUS
export const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    const { status } = req.body;
    if (!status) return res.status(400).json({ message: "Status required" });

    booking.status = status;

    //Increment tripsDone when booking is marked completed
    if (status === "Completed" && !booking.completedAt) {
      booking.completedAt = new Date();
      if (booking.driver) {
        const driver = await driverModel.findById(booking.driver);
        if (driver) {
          driver.isAvailable = true;
          driver.tripsDone = (driver.tripsDone || 0) + 1;
          await driver.save();
        }
      }
    }

    await booking.save();

    res.json(
      await Booking.findById(booking._id)
        .populate("user", "name email phone")
        .populate("driver", "name phone tripsDone")
        .populate("vehicle", "vehicleType vehicleNumber")
    );
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//DELETE BOOKING
export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // Release driver if assigned (tripsDone NOT incremented for deletes)
    if (booking.driver) {
      const driver = await driverModel.findById(booking.driver);
      if (driver) {
        driver.isAvailable = true;
        await driver.save();
      }
    }

    await booking.deleteOne();
    res.json({ message: "Booking deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getDriverBookings = async (req,res) => {
  const bookings = await Booking.find({ driver: req.params.driverId }).populate("user","name email phone").populate("driver","name phone").populate("vehicle","vehicleType vehicleNumber");
  res.json(bookings);
};

export const getUserBookings = async (req,res) => {
  const bookings = await Booking.find({ user: req.params.userId }).populate("user","name email phone").populate("driver","name phone").populate("vehicle","vehicleType vehicleNumber");
  res.json(bookings);
};

export const getBookingById = async (req,res) => {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Booking ID required" });

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid Booking ID" });
    }

    const booking = await Booking.findById(id)
      .populate("user","name email phone")
      .populate("driver","name phone")
      .populate("vehicle","vehicleType vehicleNumber");

    if(!booking) return res.status(404).json({ message:"Booking not found" });
    res.json(booking);
  } 
  catch (err) {
    console.error("getBookingById error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllBookings = async (req,res) => {
  const bookings = await Booking.find().populate("user","name email phone").populate("driver","name phone").populate("vehicle","vehicleType vehicleNumber");
  res.json(bookings);
};

// ✅ Live tracking
export const getBookingLocation = async (req,res) => {
  try{
    const booking = await Booking.findById(req.params.id).populate("driver");
    if(!booking) return res.status(404).json({ message:"Booking not found" });
    const driver = booking.driver;
    if(!driver) return res.status(404).json({ message:"Driver not assigned" });

    const locationData = await driverModel.findById(driver._id).select("location name phone");
    res.json({
      bookingId: booking._id,
      driverId: driver._id,
      driverName: driver.name,
      phone: driver.phone,
      location: locationData.location,
      status: booking.status,
      distance: booking.distance
    });
  }catch(err){ res.status(500).json({ message: err.message }); }
};
