import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import vehicleModel from "./vehicleModel.js";

const driverSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6, select: false },
  phone: { type: String },
  licenseNumber: { type: String, required: true },
  vehicleType: { type: String, required: true },
  vehicleNumber: { type: String, required: true },
  rating: { type: Number, default: 5 },
  isAvailable: { type: Boolean, default: true },
  tripsDone: { type: Number, default: 0 },
  location: {
    latitude: { type: Number, default: 0 },
    longitude: { type: Number, default: 0 },
    lastUpdated: { type: Date, default: Date.now },
  },
}, { timestamps: true });

// Hash password
driverSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

driverSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Link driver to vehicles
driverSchema.post("save", async function (doc, next) {
  try {
    await vehicleModel.updateMany(
      { vehicleNumber: doc.vehicleNumber, vehicleType: doc.vehicleType },
      { $set: { driver: doc._id } }
    );
    next();
  } catch (err) {
    next(err);
  }
});

const driverModel = mongoose.model("Driver", driverSchema);
export default driverModel;
