// ICONS
import { 
  FaShippingFast, FaLeaf, FaHeart, FaBolt, FaRegClock, 
  FaCalendarCheck, FaFire, FaUtensils, FaUserTie, FaMapMarkerAlt, 
  FaRoute, FaShieldAlt, FaHandshake, FaTruck, FaMotorcycle, 
  FaCar, FaCheck, FaPhone 
} from "react-icons/fa";

import { FaFacebook, FaInstagram, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import { FiUser, FiSmartphone, FiMail, FiHome } from 'react-icons/fi';
import { GiChefToque, GiFoodTruck } from 'react-icons/gi';

// ================== CONTACT FORM ==================
export const contactFormFields = [
  { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Enter your full name', Icon: FiUser },
  { label: 'Phone Number', name: 'phone', type: 'tel', placeholder: '+91 12345 67890', pattern: "[+]{0,1}[0-9]{10,13}", Icon: FiSmartphone },
  { label: 'Email Address', name: 'email', type: 'email', placeholder: 'your.email@example.com', Icon: FiMail },
  { label: 'Address', name: 'address', type: 'text', placeholder: 'Enter your delivery address', Icon: FiHome },
  { label: 'Dish Name', name: 'dish', type: 'text', placeholder: 'Enter dish name (e.g., Butter Chicken)', Icon: FaUtensils },
];

// ================== DRIVER FEATURES ==================
export const driverFeatures = [
  { icon: FaUserTie, title: "Verified Professional Drivers", description: "All our drivers are background-checked, licensed, and trained professionals you can trust." },
  { icon: FaMapMarkerAlt, title: "Real-Time Driver Tracking", description: "Know exactly where your driver is with live GPS tracking from pickup to delivery." },
  { icon: FaRoute, title: "Optimized Routes", description: "Our drivers use smart routing technology for the fastest and most efficient deliveries." },
  { icon: FaShieldAlt, title: "Insured & Secure", description: "Every delivery is fully insured with careful handling by our experienced drivers." },
  { icon: FaBolt, title: "Fast Pickup & Delivery", description: "Quick driver dispatch with same-day delivery options available in most areas." },
  { icon: FaHandshake, title: "Personal Service", description: "Direct communication with your assigned driver for updates and special instructions." }
];

// ================== SAMPLE DRIVERS ==================
export const sampleDrivers = [
  { name: "Rajesh Kumar", rating: 5, deliveries: 1200, vehicle: "Truck", icon: FaUserTie },
  { name: "Arjun Singh", rating: 5, deliveries: 950, vehicle: "Motorcycle", icon: FaUserTie },
  { name: "Ahmed Ali", rating: 4, deliveries: 800, vehicle: "Mini Truck", icon: FaUserTie },
  { name: "Sneha Patel", rating: 5, deliveries: 1100, vehicle: "Car", icon: FaUserTie }
];

// ================== WORKFLOW STEPS ==================
export const workflowSteps = [
  { number: 1, title: "Book Your Delivery", description: "Enter pickup and delivery locations with package details", icon: FaPhone },
  { number: 2, title: "Driver Assignment", description: "We assign the nearest verified driver to your request", icon: FaUserTie },
  { number: 3, title: "Real-Time Tracking", description: "Track your driver's location and delivery progress live", icon: FaMapMarkerAlt },
  { number: 4, title: "Safe Delivery", description: "Your package is delivered safely with confirmation", icon: FaCheck }
];

// ================== VEHICLE TYPES ==================
export const vehicleTypes = [
  { name: "Motorcycle", icon: FaMotorcycle, capacity: "Up to 15kg", best: "Documents, Small Items", price: "₹50-100" },
  { name: "Car", icon: FaCar, capacity: "Up to 50kg", best: "Medium Packages", price: "₹100-200" },
  { name: "Mini Truck", icon: FaTruck, capacity: "Up to 500kg", best: "Large Items, Furniture", price: "₹200-500" },
  { name: "Large Truck", icon: FaTruck, capacity: "Up to 2000kg", best: "Bulk Deliveries", price: "₹500-1000" }
];

// ================== STATS DATA ==================
export const statsData = [
  { label: "Active Drivers", value: 5000, suffix: "+" },
  { label: "Happy Customers", value: 25000, suffix: "+" },
  { label: "Successful Deliveries", value: 150000, suffix: "+" },
  { label: "Cities Served", value: 50, suffix: "+" }
];

// ================== SOCIAL MEDIA ==================
export const socialLinks = [
  { name: "Facebook", icon: FaFacebook, url: "https://facebook.com" },
  { name: "Instagram", icon: FaInstagram, url: "https://instagram.com" },
  { name: "Twitter", icon: FaXTwitter, url: "https://twitter.com" },
  { name: "YouTube", icon: FaYoutube, url: "https://youtube.com" },
];
