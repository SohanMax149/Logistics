import Booking from "../models/bookingModel.js";

// Helper functions
const calculateFuelCost = (distance, vehicleType) => {
  if (!distance) return 0;
  const rates = { "Mini Truck": 12, "Truck": 20, "Van": 15, "Small Van": 10, "Container": 25 };
  return distance * (rates[vehicleType] || 10);
};

const calculateMaintenanceCost = (distance, vehicleType) => {
  if (!distance) return 0;
  const rates = { "Mini Truck": 2, "Truck": 5, "Van": 3, "Small Van": 2.5, "Container": 6 };
  return distance * (rates[vehicleType] || 2);
};

// GET /api/stats/overview
export const getStatsOverview = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("vehicle");

    const totalVehicles = await Booking.distinct("vehicle").then(v => v.length);
    let completedDeliveries = 0;
    let pendingPickups = 0;
    let activeDeliveries = 0;
    let totalRevenue = 0;
    let totalDistance = 0;
    let fuelCost = 0;
    let maintenanceCost = 0;
    const activeDrivers = await Booking.distinct("driver").then(d => d.length);
    let totalOnTime = 0;
    let totalRatings = 0;

    bookings.forEach(b => {
      // Count deliveries
      if (b.status === "Completed") completedDeliveries++;
      if (b.status === "Pending") pendingPickups++;
      if (b.status === "Active" || b.status === "Ongoing") activeDeliveries++;

      // Revenue: only if paymentStatus is "Paid"
      if (b.paymentStatus === "Paid") {
        totalRevenue += b.price || 0;
      }

      // Distance, fuel, maintenance
      totalDistance += b.distance || 0;
      fuelCost += calculateFuelCost(b.distance, b.vehicle?.vehicleType);
      maintenanceCost += calculateMaintenanceCost(b.distance, b.vehicle?.vehicleType);

      // On-time delivery
      if (b.onTimeDelivery) totalOnTime++;

      // Ratings
      if (b.rating) totalRatings += b.rating;
    });

    const onTimeDeliveryRate = bookings.length
      ? ((totalOnTime / bookings.length) * 100).toFixed(2)
      : 0;

    const customerSatisfaction = bookings.length
      ? (totalRatings / bookings.length).toFixed(1)
      : 0;

    res.json({
      totalVehicles,
      completedDeliveries,
      pendingPickups,
      activeDeliveries,
      totalRevenue,
      totalDistance,
      fuelCost,
      maintenanceCost,
      activeDrivers,
      onTimeDeliveryRate,
      customerSatisfaction,
      averageDeliveryTime: 5,   // Optional, calculate if needed
      routeOptimization: 85,    // Optional placeholder
      carbonFootprint: 20       // Optional placeholder
    });

  } catch (err) {
    console.error("Stats overview error:", err);
    res.status(500).json({ message: "Error fetching stats", error: err.message, stack: err.stack });
  }
};
