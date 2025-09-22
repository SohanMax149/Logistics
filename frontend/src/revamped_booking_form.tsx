import React, { useState, useEffect } from "react";
import { FiMapPin, FiCalendar, FiClock, FiArrowRight, FiTruck, FiPackage, FiUser, FiPhone } from "react-icons/fi";
import { FaChevronDown, FaStar, FaShieldAlt, FaRoute, FaClock, FaCheckCircle } from "react-icons/fa";

// Mock data for demonstration
const vehicleTypes = [
    { name: "Mini Truck", capacity: "500kg", icon: FiTruck, price: "₹299" },
    { name: "Small Van", capacity: "800kg", icon: FiPackage, price: "₹399" },
    { name: "Large Truck", capacity: "1.5T", icon: FiTruck, price: "₹599" },
    { name: "Container", capacity: "5T", icon: FiPackage, price: "₹999" }
];

// Mock form state for demonstration
const initialForm = {
    pickup: "",
    drop: "",
    vehicleType: "",
    date: "",
    time: "",
    phone: "",
    name: ""
};

export default function BookingForm() {
    const [form, setForm] = useState(initialForm);
    const [currentStep, setCurrentStep] = useState(1);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [estimatedPrice, setEstimatedPrice] = useState(null);
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleVehicleSelect = (vehicle) => {
        setSelectedVehicle(vehicle);
        setForm({ ...form, vehicleType: vehicle.name });
        setIsDropdownOpen(false);
    };

    const handleEstimate = () => {
        setIsLoading(true);
        setTimeout(() => {
            setEstimatedPrice(selectedVehicle?.price || "₹399");
            setIsLoading(false);
            setCurrentStep(2);
        }, 2000);
    };

    const handleBook = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setCurrentStep(3);
        }, 1500);
    };

    const features = [
        { icon: FaShieldAlt, text: "Safe & Secure" },
        { icon: FaRoute, text: "Optimized Routes" },
        { icon: FaClock, text: "On-Time Delivery" },
        { icon: FaCheckCircle, text: "Verified Drivers" }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 overflow-hidden relative">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div 
                    className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl"
                    style={{ transform: `translateY(${scrollY * 0.1}px) rotate(${scrollY * 0.05}deg)` }}
                />
                <div 
                    className="absolute top-1/2 -left-40 w-80 h-80 bg-purple-500 rounded-full opacity-10 blur-3xl"
                    style={{ transform: `translateY(${scrollY * -0.1}px) rotate(${-scrollY * 0.05}deg)` }}
                />
                <div 
                    className="absolute bottom-20 right-20 w-60 h-60 bg-indigo-500 rounded-full opacity-5 blur-2xl"
                    style={{ transform: `translateY(${scrollY * 0.15}px)` }}
                />
            </div>

            <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
                <div className="w-full max-w-7xl mx-auto">
                    
                    {currentStep === 1 && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            {/* Left Side - Hero Content */}
                            <div className="text-center lg:text-left">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mb-6 shadow-2xl">
                                    <FiTruck className="text-white text-2xl" />
                                </div>
                                
                                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                                    Book Your 
                                    <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent block">
                                        Perfect Ride
                                    </span>
                                </h1>
                                
                                <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                                    Fast, reliable, and secure logistics solutions at your fingertips. 
                                    Get instant quotes and book professional drivers in minutes.
                                </p>

                                {/* Features */}
                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    {features.map((feature, index) => (
                                        <div key={index} className="flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                                            <feature.icon className="text-blue-400 text-lg flex-shrink-0" />
                                            <span className="text-white text-sm font-medium">{feature.text}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Trust Indicators */}
                                <div className="flex items-center justify-center lg:justify-start space-x-6">
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-white">50K+</div>
                                        <div className="text-sm text-slate-400">Happy Customers</div>
                                    </div>
                                    <div className="w-px h-12 bg-white/20"></div>
                                    <div className="text-center">
                                        <div className="flex items-center justify-center space-x-1">
                                            {[...Array(5)].map((_, i) => (
                                                <FaStar key={i} className="text-yellow-400 text-sm" />
                                            ))}
                                            <span className="text-white text-sm ml-2">4.9</span>
                                        </div>
                                        <div className="text-sm text-slate-400">Rating</div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Side - Booking Form */}
                            <div className="relative">
                                {/* Form Card */}
                                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl relative">
                                    {/* Gradient Border Effect */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl"></div>
                                    
                                    <div className="relative z-10">
                                        <div className="text-center mb-8">
                                            <h2 className="text-2xl font-bold text-white mb-2">Get Started</h2>
                                            <p className="text-slate-300">Fill in your details for instant booking</p>
                                        </div>

                                        <div className="space-y-6">
                                            {/* Pickup Location */}
                                            <div className="group">
                                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                                    Pickup Location
                                                </label>
                                                <div className="relative">
                                                    <FiMapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-400 text-lg z-10" />
                                                    <input
                                                        type="text"
                                                        name="pickup"
                                                        value={form.pickup}
                                                        onChange={handleChange}
                                                        className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                                                        placeholder="Enter pickup address"
                                                        required
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                                                </div>
                                            </div>

                                            {/* Drop Location */}
                                            <div className="group">
                                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                                    Drop Location
                                                </label>
                                                <div className="relative">
                                                    <FiMapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 text-lg z-10" />
                                                    <input
                                                        type="text"
                                                        name="drop"
                                                        value={form.drop}
                                                        onChange={handleChange}
                                                        className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                                                        placeholder="Enter destination address"
                                                        required
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                                                </div>
                                            </div>

                                            {/* Vehicle Type Dropdown */}
                                            <div className="group">
                                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                                    Vehicle Type
                                                </label>
                                                <div className="relative">
                                                    <button
                                                        type="button"
                                                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                                        className="w-full pl-4 pr-10 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all duration-300 backdrop-blur-sm flex items-center justify-between group-hover:bg-white/20"
                                                    >
                                                        <div className="flex items-center space-x-3">
                                                            {selectedVehicle ? (
                                                                <>
                                                                    <selectedVehicle.icon className="text-lg text-indigo-400" />
                                                                    <div className="text-left">
                                                                        <div className="font-medium">{selectedVehicle.name}</div>
                                                                        <div className="text-sm text-slate-400">{selectedVehicle.capacity} • {selectedVehicle.price}</div>
                                                                    </div>
                                                                </>
                                                            ) : (
                                                                <span className="text-slate-400">Select vehicle type</span>
                                                            )}
                                                        </div>
                                                        <FaChevronDown className={`text-white transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                                                    </button>

                                                    {isDropdownOpen && (
                                                        <div className="absolute z-50 mt-2 w-full bg-slate-800/90 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden">
                                                            {vehicleTypes.map((vehicle, index) => (
                                                                <button
                                                                    key={vehicle.name}
                                                                    type="button"
                                                                    onClick={() => handleVehicleSelect(vehicle)}
                                                                    className="w-full px-4 py-4 text-left hover:bg-white/10 transition-colors duration-200 flex items-center space-x-3 border-b border-white/10 last:border-b-0"
                                                                >
                                                                    <vehicle.icon className="text-lg text-indigo-400" />
                                                                    <div className="flex-1">
                                                                        <div className="font-medium text-white">{vehicle.name}</div>
                                                                        <div className="text-sm text-slate-400">{vehicle.capacity} capacity</div>
                                                                    </div>
                                                                    <div className="text-lg font-bold text-green-400">{vehicle.price}</div>
                                                                </button>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Date and Time */}
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div className="group">
                                                    <label className="block text-sm font-medium text-slate-300 mb-2">Date</label>
                                                    <div className="relative">
                                                        <FiCalendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-indigo-400 text-lg z-10" />
                                                        <input
                                                            type="date"
                                                            name="date"
                                                            value={form.date}
                                                            onChange={handleChange}
                                                            className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                                                            required
                                                        />
                                                    </div>
                                                </div>

                                                <div className="group">
                                                    <label className="block text-sm font-medium text-slate-300 mb-2">Time</label>
                                                    <div className="relative">
                                                        <FiClock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 text-lg z-10" />
                                                        <input
                                                            type="time"
                                                            name="time"
                                                            value={form.time}
                                                            onChange={handleChange}
                                                            className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                                <button
                                                    type="button"
                                                    onClick={handleEstimate}
                                                    disabled={isLoading}
                                                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                                                >
                                                    {isLoading ? (
                                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                    ) : (
                                                        <>
                                                            <span>Get Estimate</span>
                                                            <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {currentStep === 2 && (
                        <div className="max-w-2xl mx-auto">
                            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl text-center">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl mb-6 shadow-2xl">
                                    <FaCheckCircle className="text-white text-2xl" />
                                </div>
                                
                                <h2 className="text-3xl font-bold text-white mb-4">Estimated Price</h2>
                                <div className="text-5xl font-bold text-green-400 mb-2">{estimatedPrice}</div>
                                <p className="text-slate-300 mb-8">For your {selectedVehicle?.name} delivery</p>
                                
                                <div className="bg-white/5 rounded-2xl p-6 mb-8">
                                    <div className="flex justify-between items-center text-slate-300 mb-2">
                                        <span>Base fare:</span>
                                        <span>{estimatedPrice}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-slate-300 mb-2">
                                        <span>GST (18%):</span>
                                        <span>Included</span>
                                    </div>
                                    <div className="border-t border-white/20 pt-2 flex justify-between items-center text-white font-bold">
                                        <span>Total:</span>
                                        <span>{estimatedPrice}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleBook}
                                    disabled={isLoading}
                                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold py-4 px-8 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                                >
                                    {isLoading ? (
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    ) : (
                                        <>
                                            <span>Confirm Booking</span>
                                            <FiArrowRight />
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    )}

                    {currentStep === 3 && (
                        <div className="max-w-2xl mx-auto text-center">
                            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
                                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full mb-8 shadow-2xl">
                                    <FaCheckCircle className="text-white text-3xl" />
                                </div>
                                
                                <h2 className="text-4xl font-bold text-white mb-4">Booking Confirmed!</h2>
                                <p className="text-xl text-slate-300 mb-8">Your driver will be assigned shortly</p>
                                
                                <div className="bg-white/5 rounded-2xl p-6 space-y-3">
                                    <div className="flex justify-between text-slate-300">
                                        <span>Booking ID:</span>
                                        <span className="text-white font-mono">#LG{Math.floor(Math.random() * 10000)}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-300">
                                        <span>Vehicle:</span>
                                        <span className="text-white">{selectedVehicle?.name}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-300">
                                        <span>Total Amount:</span>
                                        <span className="text-green-400 font-bold">{estimatedPrice}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}