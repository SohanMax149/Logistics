import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  driver: { type: mongoose.Schema.Types.ObjectId, ref: "Driver" },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
  pickupLocation: { type: String, required: true, trim: true },
  dropLocation: { type: String, required: true, trim: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  price: { type: Number },
  status: { type: String, enum: ["Pending","Confirmed","Ongoing","Completed","Cancelled"], default:"Pending" },
  paymentStatus: { type: String, enum:["Unpaid","Paid","Failed","Refunded"], default:"Unpaid" },
  paymentMethod: { type: String, enum:["Cash","Card","UPI","NetBanking","Wallet"], default:"Cash" },
  completedAt: { type: Date },
  distance: { type: Number, default: 0 },
  rating: { type: Number, min: 1, max: 5 },
  fuelCost: { type: Number, default: 0 },
  maintenanceCost: { type: Number, default: 0 },
}, { timestamps: true });

const bookingModel = mongoose.model("Booking", bookingSchema);
export default bookingModel;
