import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaCheckCircle, FaClock, FaArrowLeft, FaLock, FaWifi, FaRegStar } from "react-icons/fa";
import { FiSmartphone, FiShield, FiPackage, FiAlertCircle } from "react-icons/fi";
import { LuQrCode, LuBuilding2 } from "react-icons/lu";
import { IoTimer } from "react-icons/io5";
import { useParams, useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";

const deg2rad = (deg) => deg * (Math.PI / 180);

const getDistanceFromLatLonInKm = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const getCityCoordinates = (city) => {
  if (!city) return null;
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
  if (cityCoordinates[city]) return cityCoordinates[city];

  // pseudo coords for unknown cities
  const hash = city.toLowerCase().split("").reduce((sum, c) => sum + c.charCodeAt(0), 0);
  const lat = 8 + (hash % 29);
  const lon = 68 + (hash % 29);
  return { lat, lon };
};

const PaymentPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [bookingDetails, setBookingDetails] = useState(null);
  const [distance, setDistance] = useState(null);
  const [duration, setDuration] = useState(null);
  const [amount, setAmount] = useState(0);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [upiId, setUpiId] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [bankDetails, setBankDetails] = useState({
    bank: "",
    bankAccountHolder: "",
    accountNo: "",
    branchName: "",
    ifsc: "",
  });

  const paymentMethods = [
    { id: "upi", name: "UPI", icon: FiSmartphone, subtitle: "Pay using UPI ID", popular: true, processingTime: "Instant" },
    { id: "qr", name: "QR Code", icon: LuQrCode, subtitle: "Scan & Pay", popular: true, processingTime: "Instant" },
    { id: "netbanking", name: "Net Banking", icon: LuBuilding2, subtitle: "Pay via Bank Account", popular: false, processingTime: "2-5 mins" },
  ];

  const banks = [
    { code: "SBI", name: "State Bank of India" },
    { code: "HDFC", name: "HDFC Bank" },
    { code: "ICICI", name: "ICICI Bank" },
    { code: "AXIS", name: "Axis Bank" },
    { code: "KOTAK", name: "Kotak Mahindra Bank" },
    { code: "BOB", name: "Bank of Baroda" },
    { code: "PNB", name: "Punjab National Bank" },
    { code: "CANARA", name: "Canara Bank" },
  ];

  // Fetch booking details
  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await axios.get(`/api/bookings/${bookingId}`);
        const data = res.data;
        setBookingDetails(data);

        // Calculate amount = price + fuelCost + maintenanceCost
        const calculatedAmount = (data.price || 0) + (data.fuelCost || 0) + (data.maintenanceCost || 0);
        setAmount(calculatedAmount);

        // Calculate distance & duration
        const pickupCity = data.pickup.split(",")[0].trim();
        const dropCity = data.drop.split(",")[0].trim();
        const pickupCoords = getCityCoordinates(pickupCity);
        const dropCoords = getCityCoordinates(dropCity);
        if (pickupCoords && dropCoords) {
          const km = getDistanceFromLatLonInKm(
            pickupCoords.lat, pickupCoords.lon,
            dropCoords.lat, dropCoords.lon
          );
          setDistance(km);
          setDuration((km / 40) * 60);
        }
      } catch (err) {
        console.error("Error fetching booking:", err);
      }
    };
    fetchBooking();
  }, [bookingId]);

  const handlePay = async () => {
    setIsProcessing(true);
    try {
      if (selectedPayment === "upi") {
        if (!upiId || !upiId.includes("@")) {
          alert("Please enter a valid UPI ID");
          setIsProcessing(false);
          return;
        }
        await axios.post("/api/payments/upi", { bookingId, amount, upiId });
      } else if (selectedPayment === "qr") {
        await axios.post("/api/payments/qr", { bookingId, amount });
      } else if (selectedPayment === "netbanking") {
        const { bank, bankAccountHolder, branchName, accountNo, ifsc } = bankDetails;
        if (!bank || !bankAccountHolder || !branchName || !accountNo || !ifsc) {
          alert("Please fill all required NetBanking details");
          setIsProcessing(false);
          return;
        }
        await axios.post("/api/payments/netbanking", { bookingId, amount, ...bankDetails });
      }

      navigate("/payment-success", { state: { bookingId, amount } });
      setTimeout(() => navigate(`/trackyourdriver/${bookingId}`), 5000);
    } catch (err) {
      console.error("Payment error:", err);
      alert("Payment failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (!bookingDetails) return <div className="p-10 text-center">Loading booking details...</div>;

  const calculateDuration = (distance) => {
    if (!distance) return "N/A";
    const hours = Math.floor(distance / 40);
    const minutes = Math.round(((distance / 40) - hours) * 60);
    return `${hours}h ${minutes}m`;
  };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-4">
                    <button className="p-2 hover:bg-gray-100 rounded-full transition-colors" 
                        onClick={() => navigate(-1)}>
                        <FaArrowLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">Complete Payment</h1>
                        <p className="text-sm text-gray-600">Booking ID: {bookingId}</p>
                    </div>
                    <div className="ml-auto flex items-center gap-2">
                        <div className="flex items-center gap-1 text-sm text-green-600 font-medium">
                            <FiShield className="w-4 h-4" /> Secure
                        </div>
                        <div className="flex items-center gap-1 text-sm text-blue-600">
                            <FaWifi className="w-4 h-4" /> SSL
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Payment Methods */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <div className="mb-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-2">
                                Choose Payment Method
                            </h2>
                            <p className="text-gray-600">
                                Select your preferred payment option
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            {paymentMethods.map((method) => (
                                <button key={method.id} onClick={() => setSelectedPayment(method.id)}
                                    className={`relative p-6 border-2 rounded-xl transition-all duration-200 text-left ${
                                        selectedPayment === method.id
                                            ? "border-blue-500 bg-blue-50 shadow-md"
                                            : "border-gray-200 hover:border-gray-300 bg-white hover:shadow-sm"
                                    }`} >
                                    <div className="flex items-center justify-between mb-3">
                                        <method.icon className={`w-6 h-6 ${selectedPayment === method.id ? 'text-blue-600' : 'text-gray-600'}`} />
                                        {method.popular && (
                                            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                                                Popular
                                            </span>
                                        )}
                                    </div>
                                    <h3 className={`font-semibold mb-1 ${selectedPayment === method.id ? 'text-blue-900' : 'text-gray-900'}`}>{method.name}</h3>
                                    <p className="text-sm text-gray-600 mb-2">{method.subtitle}</p>
                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                        <FaClock className="w-3 h-3" /> {method.processingTime}
                                    </div>
                                    {selectedPayment === method.id && (
                                        <div className="absolute top-3 right-3">
                                            <FaCheckCircle className="w-5 h-5 text-blue-600" />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>

                        {/* Payment Forms */}
                        <div className="space-y-6">
                            {/* UPI Form */}
                            {selectedPayment === "upi" && (
                                <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-100">
                                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                        <FiSmartphone className="w-5 h-5 text-green-600" /> UPI Payment
                                    </h3>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">UPI ID *</label>
                                            <input type="text" placeholder="yourname@okhdfcbank / yourname@sbi"
                                                value={upiId} onChange={(e) => setUpiId(e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all" />
                                            <p className="text-xs text-gray-500 mt-1">Enter your UPI ID (e.g., 9876543210@paytm)</p>
                                        </div>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                            {['@okhdfcbank', '@okaxis', '@okicici', '@oksbi', '@okkotak', 'okunion', '@okidbi', '@okcanara'].map((suffix) => (
                                                <button key={suffix} onClick={() => setUpiId(prev => prev.split('@')[0] + suffix)}
                                                    className="p-2 text-sm border border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors" >
                                                    {suffix}
                                                </button>
                                            ))}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-green-700 bg-green-100 p-3 rounded-lg">
                                            <FiShield className="w-4 h-4" /> 
                                            <span>Secure UPI payment powered by NPCI</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* QR Code Form */}
                            {selectedPayment === "qr" && (
                                <div className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-100">
                                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                        <LuQrCode className="w-5 h-5 text-purple-600" /> QR Code Payment
                                    </h3>
                                    <div className="flex flex-col items-center space-y-4">
                                        <div className="bg-white p-6 rounded-xl shadow-sm border-2 border-dashed border-purple-300 w-48 h-48 flex items-center justify-center">
                                            <QRCode value={`upi://pay?pa=${upiId || "example@upi"}&pn=${bookingDetails.driver?.name || "Driver"}&am=${amount}&cu=INR`}
                                                size={150} fgColor="#7C3AED" bgColor="transparent" />
                                        </div>
                                        <div className="text-center">
                                            <p className="font-semibold text-gray-900 mb-1">
                                                Scan to Pay ₹{amount}
                                            </p>
                                            <p className="text-sm text-gray-600">
                                                Use any UPI app to scan and pay
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-gray-600">
                                            <span className="flex items-center gap-1">
                                                <IoTimer className="w-4 h-4" />5 min validity
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <FiShield className="w-4 h-4 text-green-500" />Secure
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* NetBanking Form */}
                            {selectedPayment === "netbanking" && (
                                <div className="p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
                                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                        <LuBuilding2 className="w-5 h-5 text-indigo-600" /> Net Banking Details
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Select Bank *</label>
                                            <select value={bankDetails.bank} onChange={(e) => setBankDetails({ ...bankDetails, bank: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" >
                                                <option value="">Choose your bank</option>
                                                {banks.map((bank) => (
                                                    <option key={bank.code} value={bank.code}>{bank.name}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Account Holder Name *
                                            </label>
                                            <input type="text" placeholder="Full name as per bank account" value={bankDetails.bankAccountHolder}
                                                onChange={(e) => setBankDetails({ ...bankDetails, bankAccountHolder: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Account Number *</label>
                                            <input type="text" placeholder="Enter account number" value={bankDetails.accountNo}
                                                onChange={(e) => setBankDetails({ ...bankDetails, accountNo: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Branch Name *</label>
                                            <input type="text" placeholder="Enter branch name" value={bankDetails.branchName}
                                                onChange={(e) => setBankDetails({ ...bankDetails, branchName: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">IFSC Code *</label>
                                            <input type="text" placeholder="e.g., SBIN0001234" value={bankDetails.ifsc}
                                                onChange={(e) => setBankDetails({ ...bankDetails, ifsc: e.target.value.toUpperCase() })}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
                                        </div>
                                    </div>
                                    <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                        <div className="flex items-start gap-2">
                                            <FiAlertCircle className="w-4 h-4 text-yellow-600 mt-0.5" />
                                            <div className="text-sm text-yellow-800">
                                                <p className="font-medium">Important:</p>
                                                <p>You will be redirected to your bank's secure payment page to complete the transaction.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                            <FiPackage className="w-5 h-5 text-blue-600" /> Booking Summary
                        </h3>
                        <div className="space-y-4 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Service:</span>
                                <span className="font-medium">{bookingDetails.service}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Vehicle:</span>
                                <span className="font-medium">
                                    {bookingDetails.vehicle?.vehicleType || bookingDetails.vehicle?.vehicleNumber || "N/A"}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Driver:</span>
                                <div className="flex items-center gap-1">
                                    <span className="font-medium">
                                        {bookingDetails.driver ? bookingDetails.driver.name : "Not Assigned"}
                                    </span>
                                    <FaRegStar className="w-3 h-3 text-yellow-400 fill-current" />
                                </div>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Distance:</span>
                                <span className="font-medium">
                                    {bookingDetails.distance}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Duration:</span>
                                <span className="font-medium">
                                    {calculateDuration(bookingDetails.distance)}
                                </span>
                            </div>
                        </div>
                        <div className="mt-6 pt-4 border-t border-gray-200">
                            <div className="flex items-start gap-3">
                                <div className="flex flex-col items-center">
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <div className="w-0.5 h-6 bg-gray-300"></div>
                                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                </div>
                                <div className="flex-1 space-y-4">
                                    <div>
                                        <p className="font-medium text-sm">
                                            {bookingDetails.pickup}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Pickup Location
                                        </p>
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm">
                                            {bookingDetails.drop}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Drop Location
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 text-right">
                            <p className="text-lg font-bold">Total: ₹{amount}</p>
                        </div>
                    </div>

                    <button onClick={handlePay} disabled={!selectedPayment || isProcessing}
                        className={`w-full px-6 py-4 rounded-xl text-white font-semibold transition-colors ${
                            !selectedPayment || isProcessing ? "bg-gray-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
                        }`}>
                        {isProcessing ? "Processing..." : `Pay ₹${amount}`}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
