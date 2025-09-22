import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

const PaymentSuccessPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 p-6">
            <FaCheckCircle className="text-green-600 text-6xl mb-4" />
            <h1 className="text-2xl font-bold text-green-700 mb-2">Payment Successful !!!</h1>
            <p className="text-gray-600 mb-6">Thank you! Your payment has been confirmed.</p>
            <button onClick={() => navigate("/trackyourdriver")}
                className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition" >
                Track Your Driver
            </button>
        </div>
    );
};

export default PaymentSuccessPage;
