import axios from "axios";

const API_BASE = "http://localhost:8080/api"; // adjust if needed

// --- Estimate Ride ---
export const getEstimate = async (form) => {
  return axios.post(`${API_BASE}/estimate`, {
    pickup: form.pickup,
    drop: form.drop,
    date: form.date,
    time: form.time,
  });
};

// --- Book Ride ---
export const bookRide = async (form) => {
  return axios.post(`${API_BASE}/book`, {
    pickup: form.pickup,
    drop: form.drop,
    date: form.date,
    time: form.time,
  });
};
