import React, { useEffect, useState } from "react";
import { 
  MapPin, Navigation, Phone, MessageCircle, Clock, User, Car, 
  CheckCircle, Circle, Navigation2, Star, Share2, AlertCircle,
  ArrowRight, Timer, Route
} from "lucide-react";

const VehicleTracking = ({ bookingId = "BK001" }) => {
  const [booking, setBooking] = useState(null);
  const [driver, setDriver] = useState(null);
  const [vehicle, setVehicle] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [journeyStatus, setJourneyStatus] = useState("driver_coming"); // driver_coming, picked_up, in_transit, arrived
  const [estimatedArrival, setEstimatedArrival] = useState("12 min");
  const [distance, setDistance] = useState("2.4 km");

  // Mock data - in real app, this would come from API
  useEffect(() => {
    // Simulate fetching data
    const mockData = {
      booking: {
        id: bookingId,
        pickupLocation: "Airport Terminal 1, Gate 3",
        pickupAddress: "Chhatrapati Shivaji Maharaj International Airport, Mumbai",
        dropLocation: "Business District, Bandra Kurla Complex",
        dropAddress: "Plot No. C-38, G Block, BKC, Mumbai, Maharashtra 400051",
        bookingTime: "2024-09-17T14:30:00Z",
        estimatedFare: "₹450",
        actualFare: "₹465",
        distance: "18.5 km",
        duration: "45 min",
        paymentMethod: "UPI"
      },
      driver: {
        id: "DR001",
        name: "Rajesh Kumar",
        phone: "+91 98765 43210",
        rating: 4.8,
        totalRides: 1247,
        profileImage: "/api/placeholder/60/60",
        status: "On the way"
      },
      vehicle: {
        id: "VH001",
        type: "Sedan",
        brand: "Honda City",
        color: "White",
        plateNumber: "MH 01 AB 1234",
        year: "2022"
      },
      currentLocation: {
        lat: 19.0896,
        lng: 72.8656,
        heading: 45 // direction vehicle is facing
      }
    };

    setBooking(mockData.booking);
    setDriver(mockData.driver);
    setVehicle(mockData.vehicle);
    setCurrentLocation(mockData.currentLocation);

    // Simulate status updates
    const statusUpdates = ["driver_coming", "picked_up", "in_transit", "arrived"];
    let currentIndex = 0;
    
    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % statusUpdates.length;
      setJourneyStatus(statusUpdates[currentIndex]);
      
      // Update estimated arrival time
      const times = ["12 min", "8 min", "25 min", "Arrived"];
      setEstimatedArrival(times[currentIndex]);
      
      // Update distance
      const distances = ["2.4 km", "0.1 km", "12.3 km", "0 km"];
      setDistance(distances[currentIndex]);
    }, 8000);

    return () => clearInterval(interval);
  }, [bookingId]);

  const getStatusInfo = () => {
    switch (journeyStatus) {
      case "driver_coming":
        return {
          title: "Driver is on the way to pickup",
          subtitle: `${driver?.name} will arrive in ${estimatedArrival}`,
          color: "bg-blue-500",
          icon: Navigation
        };
      case "picked_up":
        return {
          title: "Driver has arrived at pickup",
          subtitle: "Please board the vehicle",
          color: "bg-green-500",
          icon: CheckCircle
        };
      case "in_transit":
        return {
          title: "On the way to destination",
          subtitle: `Arriving in ${estimatedArrival} • ${distance} away`,
          color: "bg-purple-500",
          icon: Route
        };
      case "arrived":
        return {
          title: "You have arrived at your destination",
          subtitle: "Trip completed successfully",
          color: "bg-green-600",
          icon: CheckCircle
        };
      default:
        return {
          title: "Tracking your ride",
          subtitle: "Please wait...",
          color: "bg-gray-500",
          icon: Circle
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
              <Car className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h1 className="font-bold text-gray-900">Trip #{booking.id}</h1>
              <p className="text-sm text-gray-600">Live tracking</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Share2 className="w-5 h-5 text-gray-600" />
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
          {/* Mock Map Interface */}
          <div className="h-[400px] lg:h-full bg-gradient-to-br from-blue-100 to-green-100 relative overflow-hidden">
            {/* Mock Map Background */}
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full" viewBox="0 0 400 400">
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#ccc" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                {/* Mock Roads */}
                <path d="M0 150 L400 150" stroke="#ddd" strokeWidth="8"/>
                <path d="M0 250 L400 250" stroke="#ddd" strokeWidth="6"/>
                <path d="M200 0 L200 400" stroke="#ddd" strokeWidth="6"/>
                <path d="M100 0 L100 400" stroke="#ddd" strokeWidth="4"/>
                <path d="M300 0 L300 400" stroke="#ddd" strokeWidth="4"/>
              </svg>
            </div>

            {/* Route Line */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <defs>
                <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
              <path
                d="M80 120 Q150 100 200 140 T320 160"
                stroke="url(#routeGradient)"
                strokeWidth="4"
                fill="none"
                strokeDasharray="8,4"
                className="animate-pulse"
              />
            </svg>

            {/* Pickup Location */}
            <div className="absolute top-[25%] left-[15%] transform -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                  <div className="bg-white px-2 py-1 rounded shadow-sm text-xs font-medium border">
                    Pickup
                  </div>
                </div>
              </div>
            </div>

            {/* Drop Location */}
            <div className="absolute top-[40%] right-[15%] transform translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                  <div className="bg-white px-2 py-1 rounded shadow-sm text-xs font-medium border">
                    Drop
                  </div>
                </div>
              </div>
            </div>

            {/* Vehicle Position */}
            <div className="absolute top-[32%] left-[45%] transform -translate-x-1/2 -translate-y-1/2 animate-pulse">
              <div className="relative">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                  <Car className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                  <div className="bg-blue-600 text-white px-3 py-1 rounded-full shadow-sm text-xs font-medium">
                    {vehicle.plateNumber}
                  </div>
                </div>
              </div>
            </div>

            {/* Map Controls */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <button className="bg-white p-2 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <Navigation2 className="w-5 h-5 text-gray-700" />
              </button>
              <button className="bg-white p-2 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <MapPin className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            {/* Current Status Banner */}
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
                <User className="w-8 h-8 text-gray-500" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900">{driver.name}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>{driver.rating}</span>
                  <span>• {driver.totalRides.toLocaleString()} trips</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">{driver.status}</p>
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="flex gap-2">
              <button className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                <Phone className="w-4 h-4" />
                Call
              </button>
              <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                <MessageCircle className="w-4 h-4" />
                Message
              </button>
            </div>
          </div>

          {/* Vehicle Details */}
          <div className="p-6 border-b border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Car className="w-5 h-5 text-blue-600" />
              Vehicle Details
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Vehicle:</span>
                <span className="font-medium">{vehicle.brand}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Type:</span>
                <span className="font-medium">{vehicle.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Color:</span>
                <span className="font-medium">{vehicle.color}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Plate:</span>
                <span className="font-bold text-blue-600">{vehicle.plateNumber}</span>
              </div>
            </div>
          </div>

          {/* Trip Details */}
          <div className="p-6 border-b border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Route className="w-5 h-5 text-purple-600" />
              Trip Details
            </h4>
            
            {/* Route */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <div className="w-0.5 h-8 bg-gray-300"></div>
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                </div>
                <div className="flex-1 space-y-6">
                  <div>
                    <p className="font-medium text-sm text-gray-900">{booking.pickupLocation}</p>
                    <p className="text-xs text-gray-500">{booking.pickupAddress}</p>
                  </div>
                  <div>
                    <p className="font-medium text-sm text-gray-900">{booking.dropLocation}</p>
                    <p className="text-xs text-gray-500">{booking.dropAddress}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Trip Stats */}
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Distance</p>
                  <p className="font-semibold">{booking.distance}</p>
                </div>
                <div>
                  <p className="text-gray-600">Duration</p>
                  <p className="font-semibold">{booking.duration}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Fare Details */}
          <div className="p-6 border-b border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <span className="text-green-600">₹</span>
              Fare Details
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Estimated Fare:</span>
                <span>{booking.estimatedFare}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span className="text-gray-900">Total Amount:</span>
                <span className="text-green-600">{booking.actualFare}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Payment Method:</span>
                <span className="text-blue-600">{booking.paymentMethod}</span>
              </div>
            </div>
          </div>

          {/* Journey Progress */}
          <div className="p-6 flex-1">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Timer className="w-5 h-5 text-orange-600" />
              Journey Progress
            </h4>
            
            <div className="space-y-3">
              {[
                { status: "driver_coming", label: "Driver assigned", time: "2:30 PM", completed: true },
                { status: "picked_up", label: "Pickup completed", time: "2:45 PM", completed: journeyStatus !== "driver_coming" },
                { status: "in_transit", label: "In transit", time: "2:47 PM", completed: journeyStatus === "in_transit" || journeyStatus === "arrived" },
                { status: "arrived", label: "Destination reached", time: "3:30 PM", completed: journeyStatus === "arrived" }
              ].map((step, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                    step.completed ? 'bg-green-500' : 
                    step.status === journeyStatus ? 'bg-blue-500 animate-pulse' : 'bg-gray-300'
                  }`}>
                    {step.completed && <CheckCircle className="w-3 h-3 text-white" />}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${step.completed ? 'text-gray-900' : 'text-gray-500'}`}>
                      {step.label}
                    </p>
                    <p className="text-xs text-gray-500">{step.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="p-6 border-t border-gray-200">
            <button className="w-full bg-red-50 hover:bg-red-100 text-red-700 py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
              <AlertCircle className="w-5 h-5" />
              Emergency Contact
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleTracking;