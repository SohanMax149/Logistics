import React, { useEffect, useState } from "react";
import {
  FaMapPin,
  FaPhoneAlt,
  FaUser,
  FaCar,
  FaCheckCircle,
  FaCircle,
  FaRegStar,
  FaRoute,
} from "react-icons/fa";
import {
  FiNavigation2,
  FiShare2,
  FiMessageCircle,
  FiAlertCircle,
} from "react-icons/fi";
import { IoTimer } from "react-icons/io5";
import { useLocation } from "react-router-dom";

const VehicleTracking = () => {
  const location = useLocation();
  // Use bookingId from state or localStorage
  const bookingId = location.state?.bookingId || localStorage.getItem("bookingId");

  const [booking, setBooking] = useState(null);
  const [driver, setDriver] = useState(null);
  const [vehicle, setVehicle] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [journeyStatus, setJourneyStatus] = useState("driver_coming");
  const [distance, setDistance] = useState(0);
  const [eta, setEta] = useState("Calculating...");

  // Fetch booking details
  useEffect(() => {
    const fetchBooking = async () => {
      try {
        if (!bookingId) return;
        const res = await fetch(`http://localhost:4000/api/bookings/${bookingId}`);
        const data = await res.json();
        setBooking(data);
        setDriver(data.driver);
        setVehicle(data.vehicle);
        setJourneyStatus(data.status || "driver_coming");
        setDistance(data.distance || 0);
      } catch (err) {
        console.error("Error fetching booking:", err);
      }
    };
    fetchBooking();
  }, [bookingId]);

  // Poll live location every 5 seconds
  useEffect(() => {
    if (!bookingId) return;

    const fetchLocation = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/bookings/${bookingId}/location`);
        const data = await res.json();
        setCurrentLocation(data.location);
        setJourneyStatus(data.status);
        setDistance(data.distance || 0);

        // ETA calculation assuming 40 km/h average speed
        if (data.distance) {
          const etaMinutes = Math.max(Math.round((data.distance / 40) * 60), 1);
          setEta(`${etaMinutes} min`);
        }
      } catch (err) {
        console.error("Error fetching location:", err);
      }
    };

    fetchLocation();
    const interval = setInterval(fetchLocation, 5000);
    return () => clearInterval(interval);
  }, [bookingId]);

  // Clear bookingId when trip ends
  useEffect(() => {
    if (journeyStatus === "arrived") {
      localStorage.removeItem("bookingId");
    }
  }, [journeyStatus]);

  const getStatusInfo = () => {
    switch (journeyStatus) {
      case "driver_coming":
        return {
          title: "Driver is on the way to pickup",
          subtitle: `${driver?.name || "Driver"} arriving in ${eta}`,
          color: "bg-blue-500",
          icon: FiNavigation2,
        };
      case "picked_up":
        return {
          title: "Driver has arrived at pickup",
          subtitle: "Please board the vehicle",
          color: "bg-green-500",
          icon: FaCheckCircle,
        };
      case "in_transit":
        return {
          title: "On the way to destination",
          subtitle: `Arriving in ${eta} • ${distance} km away`,
          color: "bg-purple-500",
          icon: FaRoute,
        };
      case "arrived":
        return {
          title: "You have arrived at your destination",
          subtitle: "Trip completed successfully",
          color: "bg-green-600",
          icon: FaCheckCircle,
        };
      default:
        return {
          title: "Tracking your ride",
          subtitle: "Please wait...",
          color: "bg-gray-500",
          icon: FaCircle,
        };
    }
  };

  const statusInfo = getStatusInfo();

  if (!booking || !driver || !vehicle) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading tracking information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-4 py-3">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <FaCar className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h1 className="font-bold text-gray-900">Trip #{booking._id}</h1>
              <p className="text-sm text-gray-600">Live tracking</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <FiShare2 className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center gap-1 text-sm text-green-600 font-medium">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Live
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl mx-auto w-full">
        {/* Map Section */}
        <div className="flex-1 relative">
          <div className="h-[400px] lg:h-full bg-gradient-to-br from-blue-100 to-green-100 relative overflow-hidden">
            {/* Mock grid */}
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full" viewBox="0 0 400 400">
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#ccc" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            {/* Vehicle */}
            {currentLocation && (
              <div className="absolute top-[32%] left-[45%] transform -translate-x-1/2 -translate-y-1/2 animate-pulse">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                  <FaCar className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                  <div className="bg-blue-600 text-white px-3 py-1 rounded-full shadow-sm text-xs font-medium">
                    {vehicle.vehicleNumber}
                  </div>
                </div>
              </div>
            )}

            {/* Status Banner */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-white rounded-xl shadow-lg border p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${statusInfo.color}`}></div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{statusInfo.title}</h3>
                    <p className="text-sm text-gray-600">{statusInfo.subtitle}</p>
                  </div>
                  <statusInfo.icon className="w-6 h-6 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Details Panel */}
        <div className="lg:w-96 bg-white border-l border-gray-200 flex flex-col">
          {/* Driver Info */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                <FaUser className="w-8 h-8 text-gray-500" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900">{driver.name}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaRegStar className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>{driver.rating || 5}</span>
                  <span>• {driver.tripsDone} trips</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2">
                <FaPhoneAlt className="w-4 h-4" /> Call
              </button>
              <button className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2">
                <FiMessageCircle className="w-4 h-4" /> Message
              </button>
            </div>
          </div>

          {/* Vehicle Details */}
          <div className="p-6 border-b border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <FaCar className="w-5 h-5 text-blue-600" /> Vehicle Details
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Type:</span>
                <span className="font-medium">{vehicle.vehicleType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Plate:</span>
                <span className="font-bold text-blue-600">{vehicle.vehicleNumber}</span>
              </div>
            </div>
          </div>

          {/* Journey Progress */}
          <div className="p-6 flex-1">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <IoTimer className="w-5 h-5 text-orange-600" /> Journey Progress
            </h4>
            <div className="space-y-3">
              {[
                { status: "driver_coming", label: "Driver assigned" },
                { status: "picked_up", label: "Pickup completed" },
                { status: "in_transit", label: "In transit" },
                { status: "arrived", label: "Destination reached" },
              ].map((step, index) => {
                const completed =
                  step.status === "driver_coming"
                    ? journeyStatus !== "driver_coming"
                    : step.status === "picked_up"
                    ? ["picked_up", "in_transit", "arrived"].includes(journeyStatus)
                    : step.status === "in_transit"
                    ? ["in_transit", "arrived"].includes(journeyStatus)
                    : journeyStatus === "arrived";

                return (
                  <div key={index} className="flex items-center gap-3">
                    <div
                      className={`w-4 h-4 rounded-full flex items-center justify-center ${
                        completed
                          ? "bg-green-500"
                          : step.status === journeyStatus
                          ? "bg-blue-500 animate-pulse"
                          : "bg-gray-300"
                      }`}
                    >
                      {completed && <FaCheckCircle className="w-3 h-3 text-white" />}
                    </div>
                    <div className="flex-1">
                      <p
                        className={`text-sm font-medium ${
                          completed ? "text-gray-900" : "text-gray-500"
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="p-6 border-t border-gray-200">
            <button className="w-full bg-red-50 hover:bg-red-100 text-red-700 py-3 px-4 rounded-lg flex items-center justify-center gap-2">
              <FiAlertCircle className="w-5 h-5" /> Emergency Contact
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleTracking;