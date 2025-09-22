import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FiTruck, FiSmartphone } from "react-icons/fi";
import { FaChevronDown, FaCheckCircle, FaMoneyBillWave, FaCreditCard } from "react-icons/fa";
import { LuBuilding2, LuQrCode } from "react-icons/lu";
import { bookingFormStyles as styles } from "../assets/dummyStyles";

const initialForm = {
    pickup: "",
    drop: "",
    vehicleType: "",
    date: "",
    time: "",
    paymentMethod: "",
};

const stateToCode = {
    Gujarat: "GJ", 
    Maharashtra: "MH", 
    Karnataka: "KA", 
    Delhi: "DL", 
    "Tamil Nadu": "TN",
    Kerala: "KL", 
    Rajasthan: "RJ", 
    Punjab: "PB", 
    Haryana: "HR", 
    "Uttar Pradesh": "UP",
    "West Bengal": "WB", 
    "Andhra Pradesh": "AP", 
    Telangana: "TS", 
    Bihar: "BR", 
    Odisha: "OD",
    "Madhya Pradesh": "MP", 
    Chhattisgarh: "CG", 
    Assam: "AS", 
    Jharkhand: "JH", 
    "Himachal Pradesh": "HP",
    Uttarakhand: "UK", 
    Goa: "GA", 
    Chandigarh: "CH", 
    "Andaman and Nicobar Islands": "AN",
    "Dadra and Nagar Haveli and Daman and Diu": "DN", 
    "Jammu and Kashmir": "JK", Ladakh: "LA",
    Lakshadweep: "LD", 
    Puducherry: "PY", 
    Sikkim: "SK", 
    Tripura: "TR", 
    Meghalaya: "ML",
    Manipur: "MN", 
    Mizoram: "MZ", 
    Nagaland: "NL", 
    Arunachal: "AR",
};

// Predefined city coordinates for major cities
const cityCoordinates = {
    Pune: { lat: 18.5204, lon: 73.8567 }, 
    Mumbai: { lat: 19.0760, lon: 72.8777 },
    Surat: { lat: 21.1702, lon: 72.8311 }, 
    Delhi: { lat: 28.6139, lon: 77.2090 },
    Bangalore: { lat: 12.9716, lon: 77.5946 }, 
    Chennai: { lat: 13.0827, lon: 80.2707 },
    Hyderabad: { lat: 17.3850, lon: 78.4867 }, 
    Jaipur: { lat: 26.9124, lon: 75.7873 },
    Kolkata: { lat: 22.5726, lon: 88.3639 }, 
    Ajmer: { lat: 26.4499, lon: 74.6399 },
};

const deg2rad = (deg) => deg * (Math.PI / 180);
const getDistanceFromLatLonInKm = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

// Payment options
const paymentOptions = [
    { name: "COD", icon: FaMoneyBillWave },
    { name: "Credit/Debit Card", icon: FaCreditCard },
    { name: "UPI", icon: FiSmartphone },
    { name: "Net Banking", icon: LuBuilding2 },
    { name: "Show QR Code", icon: LuQrCode },
];

// Generate dynamic coordinates for any city
const getCityCoordinates = (city) => {
    if (!city) return null;
    if (cityCoordinates[city]) return cityCoordinates[city];

    // Generate pseudo coordinates for unknown city
    const hash = city.toLowerCase().split("").reduce((sum, c) => sum + c.charCodeAt(0), 0);
    const lat = 8 + (hash % 29);
    const lon = 68 + (hash % 29);
    return { lat, lon };
};

export default function BookingForm() {
    const navigate = useNavigate();
    const [form, setForm] = useState(initialForm);
    const [currentStep, setCurrentStep] = useState(1);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isPaymentDropdownOpen, setIsPaymentDropdownOpen] = useState(false);
    const [vehicles, setVehicles] = useState([]);
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [estimatedPrice, setEstimatedPrice] = useState(null);
    const [distance, setDistance] = useState(null);

    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                const res = await axios.get("http://localhost:4000/api/vehicles/getAllVehicles");
                const withPrice = res.data.map((v) => {
                    let baseFare = 399, perKmRate = 10;
                    switch (v.vehicleType) {
                        case "Mini Truck": baseFare = 999; perKmRate = 15; break;
                        case "Truck": baseFare = 3000; perKmRate = 25; break;
                        case "Van": baseFare = 500; perKmRate = 12; break;
                        case "Small Van": baseFare = 300; perKmRate = 8; break;
                        case "Container": baseFare = 7000; perKmRate = 35; break;
                    }
                    return { ...v, baseFare, perKmRate };
                });
                setVehicles(withPrice);
            } 
            catch (err) {
                console.error("Error fetching vehicles:", err);
                alert("Failed to fetch vehicles. Please try again.");
            }
        };
        fetchVehicles();
    }, []);

    const fetchDistance = async (pickup, drop) => {
        const pickupCity = pickup.split(",")[0].trim();
        const dropCity = drop.split(",")[0].trim();

        const pickupCoords = getCityCoordinates(pickupCity);
        const dropCoords = getCityCoordinates(dropCity);

        if (!pickupCoords || !dropCoords) {
            const missingCity = !pickupCoords ? pickupCity : dropCity;
            alert(`Cannot calculate distance. Unknown city: ${missingCity}`);
            return null;
        }

        return getDistanceFromLatLonInKm(
            pickupCoords.lat, pickupCoords.lon,
            dropCoords.lat, dropCoords.lon
        );
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        if (e.target.name === "pickup") setSelectedVehicle(null);
    };

    const handleVehicleSelect = (vehicle) => {
        setSelectedVehicle(vehicle);
        setForm({ ...form, vehicleType: vehicle.vehicleType });
        setIsDropdownOpen(false);
    };

    const handlePaymentSelect = (payment) => {
        setForm({ ...form, paymentMethod: payment });
        setIsPaymentDropdownOpen(false);
    };

    const handleEstimate = async () => {
        if (!form.pickup || !form.drop || !form.date || !form.time || !selectedVehicle) {
            alert("Please fill all fields and select a vehicle.");
            return;
        }
        setIsLoading(true);

        const km = await fetchDistance(form.pickup, form.drop);
        if (!km) { setIsLoading(false); return; }

        setDistance(km);
        const price = selectedVehicle.baseFare + km * selectedVehicle.perKmRate;

        setTimeout(() => {
            setEstimatedPrice(Math.round(price));
            setIsLoading(false);
            setCurrentStep(2);
        }, 1000);
    };

    const handleBook = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                alert("Please login.");
                navigate("/login");
                return;
            }

            // Create booking
            const bookingResponse = await axios.post(
                "http://localhost:4000/api/bookings",
                {
                    pickupLocation: form.pickup,
                    dropLocation: form.drop,
                    vehicle: selectedVehicle?._id,
                    date: form.date,
                    time: form.time,
                    price: estimatedPrice,
                    paymentMethod: form.paymentMethod || "COD",
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            const bookingId = bookingResponse.data._id;
            localStorage.setItem("bookingId", bookingId);

            // Payment Flow
            if (form.paymentMethod === "Credit/Debit Card") {
                // Redirect to Stripe checkout
                const paymentResponse = await axios.post(
                    "http://localhost:4000/api/payment/checkout",
                    { bookingId, amount: estimatedPrice },
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                if (paymentResponse.data.url) {
                    window.location.href = paymentResponse.data.url;
                    return;
                }
            } 
            else if (
                form.paymentMethod === "UPI" ||
                form.paymentMethod === "Net Banking" ||
                form.paymentMethod === "Show QR Code"
            ) {
                // Redirect to PaymentPage.jsx
                navigate(`/payment/${bookingId}`, {
                    state: { bookingId, amount: estimatedPrice, method: form.paymentMethod },
                });
                return;
            } 
            else if (form.paymentMethod === "COD") {
                // COD flow → TrackYourDriver page
                setCurrentStep(3);
                setTimeout(() => navigate("/trackyourdriver"), 4000);
            }
        } 
        catch (error) {
            console.error("Booking/Payment failed:", error.response?.data || error.message);
            alert(error.response?.data?.message || "Booking or payment failed. Please try again.");
        }
    };

    const getPickupStateCode = () => {
        if (!form.pickup) return null;
        const pickupLower = form.pickup.toLowerCase();
        for (const [state, code] of Object.entries(stateToCode))
        if (pickupLower.includes(state.toLowerCase())) return code;
        return null;
    };

    const filteredVehicles = () => {
        const stateCode = getPickupStateCode();
        if (!stateCode) return vehicles;
        return vehicles.filter((v) => v.vehicleNumber.startsWith(stateCode));
    };

    const uniqueFilteredVehicles = [...new Map(filteredVehicles().map((v) => [v.vehicleType, v])).values()];

    return (
        <div className={styles.wrapper}>
            <div className={styles.container}>
                {/* Step 1 */}
                {currentStep === 1 && (
                    <div className={styles.currentStep1}>
                        <div className={styles.heroWrapper}>
                            <div className={styles.heroIcon}>
                                <FiTruck className="text-white text-2xl" />
                            </div>
                            <h1 className={styles.heroTitle}>
                                Book Your <span className={styles.heroHighlight}>Perfect Ride</span>
                            </h1>
                            <p className={styles.heroText}>
                                Fast, reliable, and secure logistics solutions at your fingertips.
                            </p>
                        </div>
                        <div className={styles.formCardWrapper}>
                            <div className={styles.formCard}>
                                <h2 className={styles.formTitle}>
                                    Get Started
                                </h2>
                                <p className={styles.formSubtitle}>
                                    Fill in your details for instant booking
                                </p>

                                {/* Pickup & Drop */}
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>
                                        Pickup Location
                                    </label>
                                    <input type="text" name="pickup" value={form.pickup} onChange={handleChange} 
                                        className={styles.input} placeholder="Enter pickup address" />
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>
                                        Drop Location
                                    </label>
                                    <input type="text" name="drop" value={form.drop} onChange={handleChange} 
                                        className={styles.input} placeholder="Enter destination address" />
                                </div>

                                {/* Vehicle */}
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Vehicle Type</label>
                                    <button type="button" onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
                                        className={styles.dropdownBtn}>
                                        {selectedVehicle ? selectedVehicle.vehicleType : "Select vehicle type"}
                                        <FaChevronDown className={`transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
                                    </button>
                                    {isDropdownOpen && (
                                        <div className={styles.dropdownMenu}>
                                            {uniqueFilteredVehicles.length > 0 ? uniqueFilteredVehicles.map((v) => (
                                                <button key={v._id} type="button" onClick={() => handleVehicleSelect(v)} className={styles.dropdownItem}>
                                                    <span className="text-white">
                                                        {v.vehicleType} • {v.capacity}
                                                    </span>
                                                    <span className="text-green-400 font-bold">
                                                        ₹{v.baseFare}+₹{v.perKmRate}/km
                                                    </span>
                                                </button>
                                            )) : <div className="text-white px-3 py-2">No options available</div>}
                                        </div>
                                    )}
                                </div>

                                {/* Date & Time */}
                                <div className={styles.dateTimeGrid}>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>
                                            Date
                                        </label>
                                        <input type="date" name="date" value={form.date} onChange={handleChange} 
                                            className={styles.dateTimeInput} />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>
                                            Time
                                        </label>
                                        <input type="time" name="time" value={form.time} onChange={handleChange} 
                                            className={styles.timeInput} />
                                    </div>
                                </div>

                                {/* Payment */}
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>
                                        Payment Method
                                    </label>
                                    <button type="button" onClick={() => setIsPaymentDropdownOpen(!isPaymentDropdownOpen)} 
                                        className={styles.dropdownBtn}>
                                        {form.paymentMethod || "Select Payment Method"}
                                        <FaChevronDown className={`transition-transform ${isPaymentDropdownOpen ? "rotate-180" : ""}`} />
                                    </button>
                                    {isPaymentDropdownOpen && (
                                        <div className={styles.dropdownMenu}>
                                            {paymentOptions.map((option) => {
                                                const Icon = option.icon;
                                                return <button key={option.name} type="button" onClick={() => handlePaymentSelect(option.name)} className={styles.dropdownItem}>
                                                    <Icon className="text-white mr-2" />
                                                        {option.name}
                                                    </button>;
                                            })}
                                        </div>
                                    )}
                                </div>

                                <button type="button" onClick={handleEstimate} disabled={isLoading} 
                                    className={styles.actionBtn}>
                                    {isLoading ? "Loading..." : "Get Estimate"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 2 */}
                {currentStep === 2 && (
                    <div className={styles.confirmedCard}>
                        <h2 className={styles.estimateTitle}>Estimated Price</h2>
                        <div className="text-white text-sm mb-1">
                            Distance: {distance?.toFixed(2)} km
                        </div>
                        <div className="text-white text-sm mb-1">
                            Base Fare: ₹{selectedVehicle?.baseFare}
                        </div>
                        <div className="text-white text-sm mb-2">
                            Per Km: ₹{selectedVehicle?.perKmRate} × {distance?.toFixed(2)} km
                        </div>
                        <div className={styles.estimatePrice}>
                            ₹{estimatedPrice}
                        </div>
                        <button onClick={handleBook} disabled={isLoading || !form.paymentMethod} 
                            className={styles.confirmBtn}>
                            {isLoading ? "Booking..." : "Confirm Booking"}
                        </button>
                    </div>
                )}

                {/* Step 3 */}
                {currentStep === 3 && (
                    <div className={styles.confirmedCard}>
                        <FaCheckCircle className={styles.confirmedIcon} />
                        <h2 className={styles.confirmedTitle}>
                            Booking Confirmed!
                        </h2>
                        <p className={styles.confirmedText}>
                            Your driver will be assigned shortly
                        </p>
                        <p className="text-white">
                            Vehicle: {selectedVehicle?.vehicleType || selectedVehicle?.vehicleNumber || "N/A"}
                        </p>
                        <p className="text-white text-sm">
                            Distance: {distance?.toFixed(2)} km
                        </p>
                        <p className="text-white text-sm">
                            Base Fare: ₹{selectedVehicle?.baseFare}
                        </p>
                        <p className="text-white text-sm">
                            Per Km: ₹{selectedVehicle?.perKmRate} × {distance?.toFixed(2)} km
                        </p>
                        <p className={styles.confirmedRowHighlight}>
                            Total Amount: ₹{estimatedPrice || 0}
                        </p>
                        <p className={styles.confirmedRowHighlight}>
                            Payment Method: {form.paymentMethod || "N/A"}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
