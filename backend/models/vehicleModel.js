import mongoose from 'mongoose';

// Fuel logs
const fuelLogSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  liters: { type: Number, required: true },
  cost: { type: Number, required: true }, // total refuel cost
});

// Service logs
const serviceLogSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  description: { type: String, required: true },
  cost: { type: Number, required: true },
});

const vehicleSchema = new mongoose.Schema(
  {
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
      required: true,
    },
    vehicleType: {
      type: String,
      enum: ["Mini Truck", "Truck", "Van", "Small Van", "Container"],
      required: true,
    },
    vehicleNumber: {
      type: String,
      required: [true, "Please add vehicle number"],
      unique: true,
      uppercase: true,
    },
    capacity: {
      type: String,
      required: true,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    insuranceValidTill: {
      type: Date,
    },
    rcBookNumber: {
      type: String,
    },
    mileage: { 
        type: Number, 
        default: 0 
    },
    fuelLogs: [fuelLogSchema],
    serviceLogs: [serviceLogSchema],
    lastServiceMileage: { 
        type: Number, 
        default: 0 
    },
},
{ timestamps: true }
);

const vehicleModel = mongoose.model("Vehicle", vehicleSchema);

export default vehicleModel;
