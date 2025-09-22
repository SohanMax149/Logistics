import React, { useState } from 'react';
import { FaCreditCard, FaCheckCircle, FaClock, FaTruck, FaMapPin, FaArrowLeft, FaLock, FaRegStar, FaPercent } from 'react-icons/fa';
import { FiSmartphone, FiShield, FiPackage, FiAlertCircle } from "react-icons/fi";
import { LuWallet, LuBuilding2, LuQrCode } from "react-icons/lu";
import { CiGift } from "react-icons/ci";

const LogisticsPaymentPage = () => {
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [promoCode, setPromoCode] = useState('');
  const [isPromoApplied, setIsPromoApplied] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  // Mock booking data
  const bookingData = {
    id: 'LGS-2024-001847',
    service: 'Express Delivery',
    vehicle: 'Mini Truck',
    driver: 'Rajesh Kumar',
    driverRating: 4.8,
    pickup: {
      location: 'Warehouse A, Industrial Area',
      address: 'Plot 15, Sector 18, Industrial Area, Mumbai',
      time: '2:30 PM'
    },
    drop: {
      location: 'Business District, BKC',
      address: 'Plot C-38, Bandra Kurla Complex, Mumbai',
      time: '3:45 PM (Est.)'
    },
    distance: '18.5 km',
    duration: '45 mins',
    bookingTime: 'Today, 2:15 PM'
  };

  const fareBreakdown = {
    baseFare: 320,
    distanceCharges: 92,
    timeCharges: 45,
    gst: 41.13,
    platformFee: 15,
    discount: -50,
    total: 463.13
  };

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: FaCreditCard, popular: true },
    { id: 'upi', name: 'UPI', icon: FiSmartphone, popular: true },
    { id: 'wallet', name: 'Digital Wallet', icon: LuWallet, popular: false },
    { id: 'netbanking', name: 'Net Banking', icon: LuBuilding2, popular: false },
    { id: 'qr', name: 'QR Code', icon: LuQrCode, popular: false }
  ];

  const handleCardInputChange = (field, value) => {
    if (field === 'number') {
      // Format card number with spaces
      value = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
      if (value.length > 19) return;
    }
    if (field === 'expiry') {
      value = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
      if (value.length > 5) return;
    }
    if (field === 'cvv') {
      value = value.replace(/\D/g, '');
      if (value.length > 4) return;
    }
    setCardDetails(prev => ({ ...prev, [field]: value }));
  };

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === 'logistics50') {
      setIsPromoApplied(true);
    } else {
      alert('Invalid promo code');
    }
  };

  const handlePayment = () => {
    alert(`Payment of ₹${fareBreakdown.total} initiated successfully!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-4 py-4">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <FaArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Complete Payment</h1>
            <p className="text-sm text-gray-600">Booking ID: {bookingData.id}</p>
          </div>
          <div className="ml-auto flex items-center gap-2 text-sm">
            <FiShield className="w-4 h-4 text-green-600" />
            <span className="text-green-600 font-medium">Secure Payment</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 lg:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Methods & Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Payment Methods */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Choose Payment Method</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 ${
                      selectedPayment === method.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <method.icon className={`w-5 h-5 ${
                      selectedPayment === method.id ? 'text-blue-600' : 'text-gray-600'
                    }`} />
                    <div className="flex-1 text-left">
                      <p className={`font-medium ${
                        selectedPayment === method.id ? 'text-blue-900' : 'text-gray-900'
                      }`}>
                        {method.name}
                      </p>
                      {method.popular && (
                        <p className="text-xs text-green-600 font-medium">Popular</p>
                      )}
                    </div>
                    {selectedPayment === method.id && (
                      <FaCheckCircle className="w-5 h-5 text-blue-600" />
                    )}
                  </button>
                ))}
              </div>

              {/* Payment Details Form */}
              {selectedPayment === 'card' && (
                <div className="space-y-4 p-6 bg-gray-50 rounded-xl">
                  <h3 className="font-semibold text-gray-900">Card Details</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Card Number
                      </label>
                      <input
                        type="text"
                        value={cardDetails.number}
                        onChange={(e) => handleCardInputChange('number', e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        value={cardDetails.name}
                        onChange={(e) => handleCardInputChange('name', e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          value={cardDetails.expiry}
                          onChange={(e) => handleCardInputChange('expiry', e.target.value)}
                          placeholder="MM/YY"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          value={cardDetails.cvv}
                          onChange={(e) => handleCardInputChange('cvv', e.target.value)}
                          placeholder="123"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedPayment === 'upi' && (
                <div className="space-y-4 p-6 bg-gray-50 rounded-xl">
                  <h3 className="font-semibold text-gray-900">UPI Payment</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      UPI ID
                    </label>
                    <input
                      type="text"
                      placeholder="yourname@paytm"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FiShield className="w-4 h-4 text-green-500" />
                    <span>Secure UPI payment powered by NPCI</span>
                  </div>
                </div>
              )}

              {selectedPayment === 'wallet' && (
                <div className="space-y-4 p-6 bg-gray-50 rounded-xl">
                  <h3 className="font-semibold text-gray-900">Select Wallet</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {['Paytm', 'PhonePe', 'GooglePay', 'Amazon Pay'].map((wallet) => (
                      <button
                        key={wallet}
                        className="p-3 border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-center font-medium"
                      >
                        {wallet}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Promo Code */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <CiGift className="w-5 h-5 text-purple-600" />
                Promo Code
              </h2>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter promo code"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isPromoApplied}
                />
                <button
                  onClick={applyPromoCode}
                  disabled={isPromoApplied || !promoCode}
                  className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 text-white rounded-lg font-medium transition-colors"
                >
                  {isPromoApplied ? 'Applied' : 'Apply'}
                </button>
              </div>
              {isPromoApplied && (
                <div className="mt-3 p-3 bg-green-50 rounded-lg flex items-center gap-2">
                  <FaCheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-green-800 font-medium">Promo code applied! ₹50 discount</span>
                </div>
              )}
              <p className="text-xs text-gray-500 mt-2">Try: LOGISTICS50 for ₹50 off</p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Trip Summary */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FiPackage className="w-5 h-5 text-blue-600" />
                Trip Summary
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Service:</span>
                  <span className="font-medium text-gray-900">{bookingData.service}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Vehicle:</span>
                  <span className="font-medium text-gray-900">{bookingData.vehicle}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Driver:</span>
                  <div className="flex items-center gap-1">
                    <span className="font-medium text-gray-900">{bookingData.driver}</span>
                    <div className="flex items-center gap-1">
                      <FaRegStar className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="text-xs text-gray-600">{bookingData.driverRating}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div className="w-0.5 h-8 bg-gray-300"></div>
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    </div>
                    <div className="flex-1 space-y-6">
                      <div>
                        <p className="font-medium text-sm text-gray-900">{bookingData.pickup.location}</p>
                        <p className="text-xs text-gray-500">{bookingData.pickup.address}</p>
                        <p className="text-xs text-blue-600 font-medium">{bookingData.pickup.time}</p>
                      </div>
                      <div>
                        <p className="font-medium text-sm text-gray-900">{bookingData.drop.location}</p>
                        <p className="text-xs text-gray-500">{bookingData.drop.address}</p>
                        <p className="text-xs text-orange-600 font-medium">{bookingData.drop.time}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Distance:</span>
                  <span className="font-medium">{bookingData.distance}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{bookingData.duration}</span>
                </div>
              </div>
            </div>

            {/* Fare Breakdown */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Fare Breakdown</h2>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Fare</span>
                  <span className="font-medium">₹{fareBreakdown.baseFare}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Distance Charges</span>
                  <span className="font-medium">₹{fareBreakdown.distanceCharges}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time Charges</span>
                  <span className="font-medium">₹{fareBreakdown.timeCharges}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">GST (9%)</span>
                  <span className="font-medium">₹{fareBreakdown.gst}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Platform Fee</span>
                  <span className="font-medium">₹{fareBreakdown.platformFee}</span>
                </div>
                {isPromoApplied && (
                  <div className="flex justify-between text-green-600">
                    <span className="flex items-center gap-1">
                      <FaPercent className="w-3 h-3" />
                      Promo Discount
                    </span>
                    <span className="font-medium">-₹{Math.abs(fareBreakdown.discount)}</span>
                  </div>
                )}
                
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-gray-900">Total Amount</span>
                    <span className="text-gray-900">₹{fareBreakdown.total}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Info */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl border border-green-100 p-6">
              <div className="flex items-center gap-3 mb-3">
                <FaLock className="w-5 h-5 text-green-600" />
                <h3 className="font-semibold text-gray-900">Secure Payment</h3>
              </div>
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

            {/* Payment Button */}
            <button
              onClick={handlePayment}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              Pay ₹{fareBreakdown.total}
            </button>

            {/* Terms */}
            <p className="text-xs text-gray-500 text-center">
              By completing this payment, you agree to our{' '}
              <a href="#" className="text-blue-600 hover:underline">Terms & Conditions</a> and{' '}
              <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogisticsPaymentPage;