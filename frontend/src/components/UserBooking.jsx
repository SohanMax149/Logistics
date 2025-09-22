import React, { useState } from "react";
import BookingForm from "./BookingForm";
import axios from "axios";

export default function UserBooking() {
  const [form, setForm] = useState({
    pickupLocation: "",
    dropLocation: "",
    date: "",
    time: "",
    vehicle: "",
    price: 0,
  });

  const [estimate, setEstimate] = useState(null);

  //Get price estimate (you can adjust logic here, e.g., distance-based)
  const handleEstimate = async () => {
    try {
      setEstimate("₹200 - ₹500");
    } 
    catch (err) {
      console.error(err);
      alert("Failed to fetch estimate");
    }
  };

  //Book ride and save to MongoDB
  const handleBook = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:4000/api/bookings",
        {
          pickupLocation: form.pickupLocation,
          dropLocation: form.dropLocation,
          date: form.date,
          time: form.time,
          vehicle: form.vehicle,
          price: form.price || 200,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(`Ride booked! Booking ID: ${response.data._id}`);
      setForm({
        pickupLocation: "",
        dropLocation: "",
        date: "",
        time: "",
        vehicle: "",
        price: 0,
      });
      setEstimate(null);
    } catch (err) {
      console.error("Booking error:", err);
      alert("Failed to book ride");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-900 to-gray-900 pt-24 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto mt-30">
        {/* Booking Form */}
        <BookingForm form={form} setForm={setForm} onEstimate={handleEstimate} onBook={handleBook} />

        {/* Show estimate below */}
        {estimate && (
          <p className="mt-8 text-center text-xl font-semibold text-green-400">
            Estimated Fare: {estimate}
          </p>
        )}
      </div>
    </div>
  );
}