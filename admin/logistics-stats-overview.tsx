import React, { useState } from 'react';
import { FaTruck, FaMapPin, FaClock, FaDollarSign, FaUser, FaCheckCircle, FaRoute, FaCalendarAlt } from 'react-icons/fa';
import { BiSolidPackage, BiTargetLock } from "react-icons/bi";
import { FiTrendingUp, FiTrendingDown, FiAlertTriangle, FiActivity, FiZap } from "react-icons/fi";
import { BsFuelPumpFill } from "react-icons/bs";
import { IoBarChartSharp, IoGlobeSharp } from "react-icons/io5";
import { GiPieChart } from "react-icons/gi";

const StatsOverview = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d');

  // Mock data for logistics stats
  const statsData = {
    totalVehicles: 484,
    activeDeliveries: 156,
    completedDeliveries: 2847,
    pendingPickups: 89,
    totalRevenue: 145650.75,
    fuelCost: 28340.50,
    averageDeliveryTime: 3.2, // hours
    onTimeDeliveryRate: 94.5, // percentage
    totalDistance: 125847, // km
    activeDrivers: 189,
    customerSatisfaction: 4.6, // out of 5
    warehouseUtilization: 78.5, // percentage
    maintenanceCost: 15750.25,
    delayedDeliveries: 23,
    routeOptimization: 87.3, // percentage
    carbonFootprint: 45.2 // tons CO2
  };

  const deliveryTrends = [
    { period: 'Mon', deliveries: 245, revenue: 18500 },
    { period: 'Tue', deliveries: 289, revenue: 21750 },
    { period: 'Wed', deliveries: 267, revenue: 19890 },
    { period: 'Thu', deliveries: 312, revenue: 23400 },
    { period: 'Fri', deliveries: 298, revenue: 22350 },
    { period: 'Sat', deliveries: 198, revenue: 14850 },
    { period: 'Sun', deliveries: 156, revenue: 11700 }
  ];

  const vehicleTypes = [
    { type: 'Trucks', count: 89, utilization: 82 },
    { type: 'Vans', count: 156, utilization: 91 },
    { type: 'Motorcycles', count: 67, utilization: 76 },
    { type: 'Bicycles', count: 34, utilization: 68 }
  ];

  const topRoutes = [
    { from: 'Warehouse A', to: 'Downtown', deliveries: 167, avgTime: '2.3h' },
    { from: 'Hub Central', to: 'Industrial Zone', deliveries: 134, avgTime: '3.1h' },
    { from: 'Warehouse B', to: 'Residential Area', deliveries: 98, avgTime: '1.8h' },
    { from: 'Distribution Center', to: 'Shopping District', deliveries: 87, avgTime: '2.7h' }
  ];

  const getPerformanceColor = (value, threshold) => {
    if (value >= threshold) return 'text-green-600';
    if (value >= threshold * 0.8) return 'text-yellow-600';
    return 'text-red-600';
  };

  const StatCard = ({ title, value, subtitle, icon: Icon, trend, trendValue, color = 'blue' }) => {
    const colorClasses = {
      blue: 'bg-blue-50 text-blue-600 border-blue-100',
      green: 'bg-green-50 text-green-600 border-green-100',
      yellow: 'bg-yellow-50 text-yellow-600 border-yellow-100',
      red: 'bg-red-50 text-red-600 border-red-100',
      purple: 'bg-purple-50 text-purple-600 border-purple-100',
      indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100'
    };

    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-200">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-xl ${colorClasses[color]}`}>
            <Icon size={24} />
          </div>
          {trend && (
            <div className={`flex items-center text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
              {trend === 'up' ? <FiTrendingUp size={16} className="mr-1" /> : <FiTrendingDown size={16} className="mr-1" />}
              {trendValue}%
            </div>
          )}
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
          <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">{title}</p>
          {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Logistics Overview</h1>
              <p className="text-gray-600 text-lg">Real-time insights into your logistics operations</p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={selectedTimeRange}
                onChange={(e) => setSelectedTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              >
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
              </select>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Live Data
              </div>
            </div>
          </div>
        </div>

        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Vehicles"
            value={statsData.totalVehicles}
            subtitle="Fleet size across all categories"
            icon={Truck}
            trend="up"
            trendValue="5.2"
            color="blue"
          />
          <StatCard
            title="Active Deliveries"
            value={statsData.activeDeliveries}
            subtitle="Currently in transit"
            icon={BiSolidPackage}
            trend="up"
            trendValue="12.8"
            color="green"
          />
          <StatCard
            title="On-Time Rate"
            value={`${statsData.onTimeDeliveryRate}%`}
            subtitle="Delivery performance"
            icon={FaCheckCircle}
            trend="up"
            trendValue="2.1"
            color="green"
          />
          <StatCard
            title="Total Revenue"
            value={`$${statsData.totalRevenue.toLocaleString()}`}
            subtitle="This period"
            icon={FaDollarSign}
            trend="up"
            trendValue="18.5"
            color="purple"
          />
        </div>

        {/* Operational Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Completed Deliveries"
            value={statsData.completedDeliveries.toLocaleString()}
            subtitle="Successfully delivered"
            icon={FaCheckCircle}
            trend="up"
            trendValue="8.3"
            color="green"
          />
          <StatCard
            title="Pending Pickups"
            value={statsData.pendingPickups}
            subtitle="Awaiting collection"
            icon={FaClock}
            trend="down"
            trendValue="4.1"
            color="yellow"
          />
          <StatCard
            title="Active Drivers"
            value={statsData.activeDrivers}
            subtitle="Currently on duty"
            icon={FaUser}
            trend="up"
            trendValue="3.7"
            color="indigo"
          />
          <StatCard
            title="Average Delivery Time"
            value={`${statsData.averageDeliveryTime}h`}
            subtitle="Per delivery"
            icon={FaClock}
            trend="down"
            trendValue="7.2"
            color="blue"
          />
          <StatCard
            title="Total Distance"
            value={`${statsData.totalDistance.toLocaleString()} km`}
            subtitle="Covered this period"
            icon={FaRoute}
            trend="up"
            trendValue="15.9"
            color="purple"
          />
          <StatCard
            title="Customer Satisfaction"
            value={`${statsData.customerSatisfaction}/5`}
            subtitle="Average rating"
            icon={BiTargetLock}
            trend="up"
            trendValue="1.8"
            color="green"
          />
        </div>

        {/* Financial & Cost Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Fuel Costs"
            value={`$${statsData.fuelCost.toLocaleString()}`}
            subtitle="This period"
            icon={BsFuelPumpFill}
            trend="up"
            trendValue="12.4"
            color="red"
          />
          <StatCard
            title="Maintenance Cost"
            value={`$${statsData.maintenanceCost.toLocaleString()}`}
            subtitle="Vehicle upkeep"
            icon={FiActivity}
            trend="down"
            trendValue="3.2"
            color="yellow"
          />
          <StatCard
            title="Route Optimization"
            value={`${statsData.routeOptimization}%`}
            subtitle="Efficiency score"
            icon={FaRoute}
            trend="up"
            trendValue="5.7"
            color="green"
          />
          <StatCard
            title="Carbon Footprint"
            value={`${statsData.carbonFootprint}t CO₂`}
            subtitle="Environmental impact"
            icon={Globe}
            trend="down"
            trendValue="8.1"
            color="green"
          />
        </div>

        {/* Performance Alerts */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <FiAlertTriangle className="mr-3 text-yellow-600" size={24} />
            Performance Alerts
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-yellow-800">Delayed Deliveries</p>
                  <p className="text-2xl font-bold text-yellow-900">{statsData.delayedDeliveries}</p>
                </div>
                <FiAlertTriangle className="text-yellow-600" size={32} />
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-blue-800">Warehouse Utilization</p>
                  <p className="text-2xl font-bold text-blue-900">{statsData.warehouseUtilization}%</p>
                </div>
                <BiSolidPackage className="text-blue-600" size={32} />
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-green-800">System Efficiency</p>
                  <p className="text-2xl font-bold text-green-900">98.7%</p>
                </div>
                <FiZap className="text-green-600" size={32} />
              </div>
            </div>
          </div>
        </div>

        {/* Vehicle Fleet Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <FaTruck className="mr-3 text-blue-600" size={24} />
              Fleet Overview
            </h3>
            <div className="space-y-4">
              {vehicleTypes.map((vehicle, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-semibold text-gray-900">{vehicle.type}</p>
                    <p className="text-sm text-gray-600">{vehicle.count} vehicles</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">{vehicle.utilization}%</p>
                    <p className="text-xs text-gray-500">Utilization</p>
                  </div>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${vehicle.utilization >= 80 ? 'bg-green-500' : vehicle.utilization >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${vehicle.utilization}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Routes */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <Route className="mr-3 text-purple-600" size={24} />
              Top Routes
            </h3>
            <div className="space-y-4">
              {topRoutes.map((route, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex-1">
                    <div className="flex items-center text-sm text-gray-900 font-medium">
                      <FaMapPin className="text-green-500 mr-1" size={14} />
                      {route.from}
                    </div>
                    <div className="flex items-center text-sm text-gray-600 mt-1">
                      <FaMapPin className="text-red-500 mr-1" size={14} />
                      {route.to}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">{route.deliveries}</p>
                    <p className="text-xs text-gray-500">deliveries</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-sm font-semibold text-blue-600">{route.avgTime}</p>
                    <p className="text-xs text-gray-500">avg time</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly Performance Chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 flex items-center">
              <IoBarChartSharp className="mr-3 text-indigo-600" size={24} />
              Weekly Performance
            </h3>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span className="text-gray-600">Deliveries</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span className="text-gray-600">Revenue ($)</span>
              </div>
            </div>
          </div>
          <div className="h-64 flex items-end justify-between gap-2">
            {deliveryTrends.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="w-full relative mb-2" style={{ height: '200px' }}>
                  <div 
                    className="absolute bottom-0 w-1/2 bg-blue-500 rounded-t"
                    style={{ height: `${(day.deliveries / 350) * 100}%` }}
                  ></div>
                  <div 
                    className="absolute bottom-0 right-0 w-1/2 bg-green-500 rounded-t"
                    style={{ height: `${(day.revenue / 25000) * 100}%` }}
                  ></div>
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-gray-900">{day.period}</p>
                  <p className="text-xs text-gray-500">{day.deliveries}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;