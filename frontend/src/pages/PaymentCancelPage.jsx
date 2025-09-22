import React from "react";
import { useNavigate } from "react-router-dom";
import { FaTimesCircle } from "react-icons/fa";

const PaymentCancelPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-red-50 p-6">
            <FaTimesCircle className="text-red-600 text-6xl mb-4" />
            <h1 className="text-2xl font-bold text-red-700 mb-2">Payment Cancelled ❌</h1>
            <p className="text-gray-600 mb-6">It looks like your payment did not go through.</p>
            <button onClick={() => navigate("/payment")}
                className="px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition" >
                Try Again
            </button>
        </div>
    );
};

export default PaymentCancelPage;
