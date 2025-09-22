import React, { useState } from "react";
import { FaCheckCircle, FaCreditCard, FaClock, FaArrowLeft, FaLock, FaWifi, FaRegStar, FaUser, FaMapPin } from "react-icons/fa";
import { FiSmartphone, FiShield, FiPackage, FiAlertCircle } from "react-icons/fi";
import { LuQrCode, LuBuilding2 } from "react-icons/lu";
import { CiGift } from "react-icons/ci";
import { IoTimer } from "react-icons/io5";

const ImprovedPaymentPage = ({ amount = 500, bookingId = "BOOK-001" }) => {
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

  // Mock booking details
  const bookingDetails = {
    id: bookingId,
    service: "Premium Delivery",
    pickup: "Warehouse A, Industrial Area",
    drop: "Business District, BKC",
    distance: "12.5 km",
    duration: "35 mins",
    driver: "Rajesh Kumar",
    vehicle: "Mini Truck",
    bookingTime: "Today, 2:30 PM"
  };

  const paymentMethods = [
    { 
      id: "upi", 
      name: "UPI", 
      icon: FiSmartphone, 
      subtitle: "Pay using UPI ID",
      popular: true,
      processingTime: "Instant"
    },
    { 
      id: "qr", 
      name: "QR Code", 
      icon: LuQrCode, 
      subtitle: "Scan & Pay",
      popular: true,
      processingTime: "Instant"
    },
    { 
      id: "netbanking", 
      name: "Net Banking", 
      icon: LuBuilding2, 
      subtitle: "Pay via Bank Account",
      popular: false,
      processingTime: "2-5 mins"
    },
  ];

  const banks = [
    { code: "SBI", name: "State Bank of India" },
    { code: "HDFC", name: "HDFC Bank" },
    { code: "ICICI", name: "ICICI Bank" },
    { code: "AXIS", name: "Axis Bank" },
    { code: "KOTAK", name: "Kotak Mahindra Bank" },
    { code: "BOB", name: "Bank of Baroda" },
    { code: "PNB", name: "Punjab National Bank" },
    { code: "CANARA", name: "Canara Bank" }
  ];

  const handlePay = async () => {
    setIsProcessing(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (selectedPayment === "upi") {
      if (!upiId || !upiId.includes('@')) {
        alert("Please enter a valid UPI ID");
        setIsProcessing(false);
        return;
      }
      alert(`✅ UPI payment of ₹${amount} processed successfully!\nTransaction ID: TXN${Date.now()}\nFrom: ${upiId}`);
    } 
    else if (selectedPayment === "qr") {
      alert(`✅ QR payment of ₹${amount} completed!\nTransaction ID: TXN${Date.now()}\nBooking: ${bookingId}`);
    } 
    else if (selectedPayment === "netbanking") {
      const { bank, bankAccountHolder, branchName, accountNo, ifsc } = bankDetails;
      if (!bank || !bankAccountHolder || !branchName || !accountNo || !ifsc) {
        alert("Please fill all required NetBanking details");
        setIsProcessing(false);
        return;
      }
      alert(`✅ NetBanking payment of ₹${amount} processed successfully!\nBank: ${bank}\nAccount: ****${accountNo.slice(-4)}\nTransaction ID: TXN${Date.now()}`);
    }
    
    setIsProcessing(false);
  };

  // Generate QR Code data
  const generateQRData = () => {
    return `upi://pay?pa=merchant@upi&pn=LogisticsApp&am=${amount}&tn=Booking-${bookingId}&cu=INR`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <FaArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Complete Payment</h1>
              <p className="text-sm text-gray-600">Booking ID: {bookingId}</p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <div className="flex items-center gap-1 text-sm text-green-600 font-medium">
                <FiShield className="w-4 h-4" />
                Secure
              </div>
              <div className="flex items-center gap-1 text-sm text-blue-600">
                <FaWifi className="w-4 h-4" />
                SSL
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Methods Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Payment Method Selection */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-2">Choose Payment Method</h2>
                <p className="text-gray-600">Select your preferred payment option</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`relative p-6 border-2 rounded-xl transition-all duration-200 text-left ${
                      selectedPayment === method.id
                        ? "border-blue-500 bg-blue-50 shadow-md"
                        : "border-gray-200 hover:border-gray-300 bg-white hover:shadow-sm"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <method.icon className={`w-6 h-6 ${
                        selectedPayment === method.id ? 'text-blue-600' : 'text-gray-600'
                      }`} />
                      {method.popular && (
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                          Popular
                        </span>
                      )}
                    </div>
                    <h3 className={`font-semibold mb-1 ${
                      selectedPayment === method.id ? 'text-blue-900' : 'text-gray-900'
                    }`}>
                      {method.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">{method.subtitle}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <FaClock className="w-3 h-3" />
                      {method.processingTime}
                    </div>
                    {selectedPayment === method.id && (
                      <div className="absolute top-3 right-3">
                        <FaCheckCircle className="w-5 h-5 text-blue-600" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {/* Payment Details Forms */}
              <div className="space-y-6">
                {selectedPayment === "upi" && (
                  <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-100">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <FiSmartphone className="w-5 h-5 text-green-600" />
                      UPI Payment
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          UPI ID *
                        </label>
                        <input
                          type="text"
                          placeholder="yourname@paytm / yourname@phonepe"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Enter your UPI ID (e.g., 9876543210@paytm)
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {['@paytm', '@phonepe', '@googlepay', '@amazonpay'].map((suffix) => (
                          <button
                            key={suffix}
                            onClick={() => setUpiId(prev => prev.split('@')[0] + suffix)}
                            className="p-2 text-sm border border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors"
                          >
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

                {selectedPayment === "qr" && (
                  <div className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-100">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <LuQrCode className="w-5 h-5 text-purple-600" />
                      QR Code Payment
                    </h3>
                    <div className="flex flex-col items-center space-y-4">
                      <div className="bg-white p-6 rounded-xl shadow-sm border-2 border-dashed border-purple-300">
                        {/* Mock QR Code */}
                        <div className="w-48 h-48 bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg flex items-center justify-center relative">
                          <LuQrCode className="w-24 h-24 text-white" />
                          <div className="absolute inset-0 bg-white bg-opacity-10 rounded-lg"></div>
                          {/* QR Pattern Simulation */}
                          <div className="absolute inset-4 border-2 border-white opacity-50 rounded"></div>
                          <div className="absolute top-6 left-6 w-8 h-8 bg-white opacity-80 rounded"></div>
                          <div className="absolute top-6 right-6 w-8 h-8 bg-white opacity-80 rounded"></div>
                          <div className="absolute bottom-6 left-6 w-8 h-8 bg-white opacity-80 rounded"></div>
                        </div>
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
                          <IoTimer className="w-4 h-4" />
                          5 min validity
                        </span>
                        <span className="flex items-center gap-1">
                          <FiShield className="w-4 h-4 text-green-500" />
                          Secure
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {selectedPayment === "netbanking" && (
                  <div className="p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <LuBuilding2 className="w-5 h-5 text-indigo-600" />
                      Net Banking Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Select Bank *
                        </label>
                        <select
                          value={bankDetails.bank}
                          onChange={(e) => setBankDetails({ ...bankDetails, bank: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        >
                          <option value="">Choose your bank</option>
                          {banks.map((bank) => (
                            <option key={bank.code} value={bank.code}>
                              {bank.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Account Holder Name *
                        </label>
                        <input
                          type="text"
                          placeholder="Full name as per bank account"
                          value={bankDetails.bankAccountHolder}
                          onChange={(e) => setBankDetails({ ...bankDetails, bankAccountHolder: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Account Number *
                        </label>
                        <input
                          type="text"
                          placeholder="Enter account number"
                          value={bankDetails.accountNo}
                          onChange={(e) => setBankDetails({ ...bankDetails, accountNo: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Branch Name *
                        </label>
                        <input
                          type="text"
                          placeholder="Enter branch name"
                          value={bankDetails.branchName}
                          onChange={(e) => setBankDetails({ ...bankDetails, branchName: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          IFSC Code *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g., SBIN0001234"
                          value={bankDetails.ifsc}
                          onChange={(e) => setBankDetails({ ...bankDetails, ifsc: e.target.value.toUpperCase() })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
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

          {/* Booking Summary Sidebar */}
          <div className="space-y-6">
            {/* Booking Details */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                <FiPackage className="w-5 h-5 text-blue-600" />
                Booking Summary
              </h3>
              
              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Service:</span>
                  <span className="font-medium">{bookingDetails.service}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Vehicle:</span>
                  <span className="font-medium">{bookingDetails.vehicle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Driver:</span>
                  <div className="flex items-center gap-1">
                    <span className="font-medium">{bookingDetails.driver}</span>
                    <FaRegStar className="w-3 h-3 text-yellow-400 fill-current" />
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Distance:</span>
                  <span className="font-medium">{bookingDetails.distance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{bookingDetails.duration}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div className="w-0.5 h-6 bg-gray-300"></div>
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    </div>
                    <div className="flex-1 space-y-4">
                      <div>
                        <p className="font-medium text-sm">{bookingDetails.pickup}</p>
                        <p className="text-xs text-gray-500">Pickup Location</p>
                      </div>
                      <div>
                        <p className="font-medium text-sm">{bookingDetails.drop}</p>
                        <p className="text-xs text-gray-500">Drop Location</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Amount Breakdown */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-4">Amount Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Fare:</span>
                  <span>₹{Math.floor(amount * 0.7)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Distance Charges:</span>
                  <span>₹{Math.floor(amount * 0.2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Service Tax:</span>
                  <span>₹{Math.floor(amount * 0.1)}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Amount:</span>
                    <span className="text-green-600">₹{amount}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Features */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl border border-green-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <FaLock className="w-5 h-5 text-green-600" />
                Secure Payment
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="w-4 h-4 text-green-500" />
                  256-bit SSL encryption
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="w-4 h-4 text-green-500" />
                  PCI DSS compliant
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="w-4 h-4 text-green-500" />
                  100% secure transactions
                </li>
              </ul>
            </div>

            {/* Pay Button */}
            {selectedPayment && (
              <button
                onClick={handlePay}
                disabled={isProcessing}
                className={`w-full py-4 px-6 rounded-xl font-bold text-lg shadow-lg transition-all duration-200 transform hover:scale-105 ${
                  isProcessing 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : selectedPayment === 'upi' 
                      ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white hover:shadow-xl'
                      : selectedPayment === 'qr'
                        ? 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white hover:shadow-xl'
                        : 'bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white hover:shadow-xl'
                }`}
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </div>
                ) : (
                  `Pay ₹${amount}`
                )}
              </button>
            )}

            {!selectedPayment && (
              <div className="text-center p-4 text-gray-500">
                <p className="text-sm">Select a payment method to continue</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImprovedPaymentPage;