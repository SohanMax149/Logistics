import mongoose from "mongoose";

const statsSchema = new mongoose.Schema(
{
  totalVehicles: { 
    type: Number, 
    default: 0 
  },
  activeDeliveries: { 
    type: Number, 
    default: 0 
  },
  completedDeliveries: { 
    type: Number, 
    default: 0 
  },
  pendingPickups: { 
    type: Number, 
    default: 0 
  },
  totalRevenue: { 
    type: Number, 
    default: 0 
  },
  fuelCost: { 
    type: Number, 
    default: 0 
  },
  maintenanceCost: { 
    type: Number, 
    default: 0 
  },
  averageDeliveryTime: { 
    type: Number, 
    default: 0 
  }, // hours
  onTimeDeliveryRate: { 
    type: Number, 
    default: 0 
  }, // percentage
  totalDistance: { 
    type: Number, 
    default: 0 
  }, // km
  activeDrivers: { 
    type: Number, 
    default: 0 
  },
  customerSatisfaction: { 
    type: Number, 
    default: 0 
  }, // out of 5
  warehouseUtilization: { 
    type: Number, 
    default: 0 
  }, // percentage
  delayedDeliveries: { 
    type: Number, 
    default: 0 
  },
  routeOptimization: { 
    type: Number, 
    default: 0 
  }, // percentage
  carbonFootprint: { 
    type: Number, 
    default: 0 
  }, // tons CO2
},
{ timestamps: true }
);

export default mongoose.model("Stats", statsSchema);
