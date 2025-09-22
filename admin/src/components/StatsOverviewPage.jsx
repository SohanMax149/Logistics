import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaTruck, FaClock, FaRupeeSign, FaUser, FaCheckCircle, FaRoute } from "react-icons/fa";
import { BiSolidPackage } from "react-icons/bi";
import { FiTrendingUp, FiTrendingDown, FiAlertTriangle, FiZap } from "react-icons/fi";
import { BsFuelPumpFill } from "react-icons/bs";
import { IoGlobeSharp } from "react-icons/io5";
import { Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const StatsOverviewPage = () => {
  const [statsData, setStatsData] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('http://localhost:4000/api/stats/overview');
        setStatsData(response.data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchStats();
  }, []);

  const formatNumber = (value) => (value === undefined || value === null ? '0' : value.toFixed(2));

  if (error) return <div>Error: {error}</div>;

  // Bar Chart
  const barData = {
    labels: ['Completed', 'Pending', 'Active Deliveries'],
    datasets: [
      {
        label: 'Deliveries',
        data: [
          statsData.completedDeliveries || 0,
          statsData.pendingPickups || 0,
          statsData.activeDeliveries || 0
        ],
        backgroundColor: 'rgba(75, 192, 192, 0.5)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1
      }
    ]
  };

  // Pie Chart
  const pieData = {
    labels: ['Fuel Costs', 'Maintenance', 'Revenue'],
    datasets: [
      {
        data: [
          statsData.fuelCost || 0,
          statsData.maintenanceCost || 0,
          statsData.totalRevenue || 0
        ],
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56']
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br bg-gray-50 p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Logistics Overview</h1>
              <p className="text-gray-600 mt-1">Real-time insights into your logistics operations</p>
            </div>
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Vehicles" value={statsData.totalVehicles} subtitle="Fleet size across all categories" trend="up" trendValue="5.2" color="blue" icon={<FaTruck size={24} />} />
          <StatCard title="Active Deliveries" value={statsData.activeDeliveries} subtitle="Currently in transit" trend="up" trendValue="12.8" color="green" icon={<FaRoute size={24} />} />
          <StatCard title="On-Time Rate" value={`${statsData.onTimeDeliveryRate}%`} subtitle="Delivery performance" trend="up" trendValue="2.1" color="green" icon={<FaClock size={24} />} />
          <StatCard title="Total Revenue" value={`₹${statsData.totalRevenue !== undefined ? formatNumber(statsData.totalRevenue) : '0'}`} subtitle="This period" trend="up" trendValue="18.5" color="purple" icon={<FaRupeeSign size={24} />} />
        </div>

        {/* Operational Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <StatCard title="Completed Deliveries" value={statsData.completedDeliveries} subtitle="Successfully delivered" trend="up" trendValue="8.3" color="green" icon={<FaCheckCircle size={24} />} />
          <StatCard title="Pending Pickups" value={statsData.pendingPickups} subtitle="Awaiting collection" trend="down" trendValue="4.1" color="yellow" icon={<FiAlertTriangle size={24} />} />
          <StatCard title="Active Drivers" value={statsData.activeDrivers} subtitle="Currently on duty" trend="up" trendValue="3.7" color="indigo" icon={<FaUser size={24} />} />
          <StatCard title="Average Delivery Time" value={`${statsData.averageDeliveryTime} hours`} subtitle="Per delivery" trend="down" trendValue="7.2" color="blue" icon={<FaClock size={24} />} />
          <StatCard title="Total Distance" value={`${statsData.totalDistance} km`} subtitle="Covered this period" trend="up" trendValue="15.9" color="purple" icon={<BsFuelPumpFill size={24} />} />
          <StatCard title="Customer Satisfaction" value={`${statsData.customerSatisfaction}/5`} subtitle="Average rating" trend="up" trendValue="1.8" color="green" icon={<BiSolidPackage size={24} />} />
        </div>

        {/* Financial Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Fuel Costs" value={`₹${statsData.fuelCost !== undefined ? formatNumber(statsData.fuelCost) : '0'}`} subtitle="This period" trend="up" trendValue="12.4" color="red" icon={<BsFuelPumpFill size={24} />} />
          <StatCard title="Maintenance Cost" value={`₹${statsData.maintenanceCost !== undefined ? formatNumber(statsData.maintenanceCost) : '0'}`} subtitle="Vehicle upkeep" trend="down" trendValue="3.2" color="yellow" icon={<FiZap size={24} />} />
          <StatCard title="Route Optimization" value={`${statsData.routeOptimization}%`} subtitle="Efficiency score" trend="up" trendValue="5.7" color="green" icon={<FiTrendingUp size={24} />} />
          <StatCard title="Carbon Footprint" value={`${statsData.carbonFootprint}t CO₂`} subtitle="Environmental impact" trend="down" trendValue="8.1" color="green" icon={<IoGlobeSharp size={24} />} />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Deliveries Overview</h3>
            <Bar data={barData} options={{ responsive: true }} />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Financial Breakdown</h3>
            <Pie data={pieData} options={{ responsive: true }} />
          </div>
        </div>
      </div>
    </div>
  );
};

// StatCard Component
const StatCard = ({ title, value, subtitle, trend, trendValue, color = 'blue', icon }) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    green: 'bg-green-50 text-green-600 border-green-100',
    yellow: 'bg-yellow-50 text-yellow-600 border-yellow-100',
    red: 'bg-red-50 text-red-600 border-red-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-200">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${colorClasses[color]}`}>{icon}</div>
        {trend && (
          <div className={`flex items-center text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {trend === 'up' ? <FiTrendingUp size={16} className="mr-1" /> : <FiTrendingDown size={16} className="mr-1" />}
            {trendValue}%
          </div>
        )}
      </div>
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-1">{value || '0'}</h3>
        <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">{title}</p>
        {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
      </div>
    </div>
  );
};

export default StatsOverviewPage;
