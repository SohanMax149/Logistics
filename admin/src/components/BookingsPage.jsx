import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaPlus, FaEdit, FaSearch, FaFilter, FaCalendarAlt, FaClock, FaUser, FaCarAlt } from "react-icons/fa";
import { FaX } from "react-icons/fa6";
import { FiTrash2, FiDownload } from "react-icons/fi";
import { adminBookingsStyles as styles } from '../assets/adminStyles';

// Centralized API base URL
const API_BASE = "http://localhost:4000/api";

const BookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({
    user: '',
    driver: '',
    vehicle: '',
    pickupLocation: '',
    dropLocation: '',
    date: '',
    time: '',
    price: '',
    status: 'Pending',
    paymentStatus: 'Pending',
    distance: 0
  });

  // Fetch bookings from backend
  const fetchBookings = async () => {
    try {
      const res = await axios.get(`${API_BASE}/bookings`);
      setBookings(res.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch drivers and vehicles
  useEffect(() => {
    fetchBookings();

    const fetchDrivers = async () => {
      try {
        const res = await axios.get(`${API_BASE}/drivers`);
        setDrivers(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    const fetchVehicles = async () => {
      try {
        const res = await axios.get(`${API_BASE}/vehicles/getAllVehicles`);
        setVehicles(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchDrivers();
    fetchVehicles();
  }, []);

  // Handle input changes
  const handleInputChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Add / Update booking
  const handleSubmit = async () => {
    try {
      const payload = {
        userId: formData.user,
        driverId: formData.driver,
        vehicle: formData.vehicle,
        pickupLocation: formData.pickupLocation,
        dropLocation: formData.dropLocation,
        date: formData.date,
        time: formData.time,
        price: formData.price,
        status: formData.status,
        paymentStatus: formData.paymentStatus,
        distance: formData.distance
      };

      if (editingBooking) {
        await axios.put(`${API_BASE}/bookings/${editingBooking._id}`, payload);
      } else {
        await axios.post(`${API_BASE}/bookings/bookings`, payload);
      }

      fetchBookings();
      setShowAddForm(false);
      setEditingBooking(null);
      setFormData({
        user: '',
        driver: '',
        vehicle: '',
        pickupLocation: '',
        dropLocation: '',
        date: '',
        time: '',
        price: '',
        status: 'Pending',
        paymentStatus: 'Pending',
        distance: 0
      });
    } catch (err) {
      console.error("Error saving booking:", err);
    }
  };

  // Edit booking
  const handleEdit = (booking) => {
    setEditingBooking(booking);
    setFormData({
      user: booking.user?._id || '',
      driver: booking.driver?._id || '',
      vehicle: booking.vehicle?._id || '',
      pickupLocation: booking.pickupLocation || '',
      dropLocation: booking.dropLocation || '',
      date: booking.date ? booking.date.split("T")[0] : '',
      time: booking.time || '',
      price: booking.price || '',
      status: booking.status || 'Pending',
      paymentStatus: booking.paymentStatus || 'Pending',
      distance: booking.distance || 0
    });
    setShowAddForm(true);
  };

  // Delete booking
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      await axios.delete(`${API_BASE}/bookings/${id}`);
      fetchBookings();
    } catch (err) {
      console.error("Error deleting booking:", err);
    }
  };

  const exportToCSV = () => {
    if (!bookings || bookings.length === 0) {
      alert("No bookings to export!");
      return;
    }

    const headers = [
      "Booking ID","User","Driver","Vehicle Type","Vehicle Number",
      "Pickup Location","Drop Location","Distance (km)","Date","Time","Price",
      "Status","Payment Status","Created At","Completed At"
    ];

    const csvContent = [
      headers.join(","),
      ...bookings.map(b => [
        `"${b._id}"`,
        `"${b.user?.name || "N/A"}"`,
        `"${b.driver?.name || "N/A"}"`,
        `"${b.vehicle?.vehicleType || "N/A"}"`,
        `"${b.vehicle?.vehicleNumber || "N/A"}"`,
        `"${b.pickupLocation || "N/A"}"`,
        `"${b.dropLocation || "N/A"}"`,
        `"${b.distance || 0}"`,
        `"${b.date ? new Date(b.date).toLocaleDateString() : "N/A"}"`,
        `"${b.time || "N/A"}"`,
        `"${b.price || 0}"`,
        `"${b.status || "Pending"}"`,
        `"${b.paymentStatus || "Pending"}"`,
        `"${b.createdAt ? new Date(b.createdAt).toLocaleString() : "N/A"}"`,
        `"${b.completedAt ? new Date(b.completedAt).toLocaleString() : "N/A"}"`
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "BookingsData.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Filtered bookings & stats
  const filteredBookings = bookings.filter(booking => {
    const matchesSearch =
      booking.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.driver?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.vehicle?.vehicleType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.vehicle?.vehicleNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.pickupLocation?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.dropLocation?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = !statusFilter || booking.status?.toLowerCase() === statusFilter.toLowerCase();
    const matchesPayment = !paymentFilter || booking.paymentStatus?.toLowerCase() === paymentFilter.toLowerCase();

    return matchesSearch && matchesStatus && matchesPayment;
  });

  const totalBookings = bookings.length;
  const completedBookings = bookings.filter(b => b.status?.toLowerCase() === 'completed').length;
  const inProgressBookings = bookings.filter(
    b => ['ongoing', 'in progress'].includes(b.status?.toLowerCase())
  ).length;
  const pendingBookings = bookings.filter(b => b.status?.toLowerCase() === 'pending').length;
  const totalRevenue = bookings
    .filter(b => b.paymentStatus?.toLowerCase() === 'paid')
    .reduce((sum, b) => sum + (b.price || 0), 0)
    .toFixed(2);

  const getStatusBadge = (status) => {
    switch ((status || '').toLowerCase()) {
      case 'pending': return "px-3 py-1 inline-flex text-sm font-semibold rounded-full bg-yellow-100 text-yellow-800";
      case 'confirmed': return "px-3 py-1 inline-flex text-sm font-semibold rounded-full bg-blue-100 text-blue-800";
      case 'ongoing':
      case 'in progress': return "px-3 py-1 inline-flex text-sm font-semibold rounded-full bg-purple-100 text-purple-800";
      case 'completed': return "px-3 py-1 inline-flex text-sm font-semibold rounded-full bg-green-100 text-green-800";
      case 'cancelled': return "px-3 py-1 inline-flex text-sm font-semibold rounded-full bg-red-100 text-red-800";
      default: return "px-3 py-1 inline-flex text-sm font-semibold rounded-full bg-gray-100 text-gray-800";
    }
  };

  const getPaymentBadge = (paymentStatus) => {
    switch ((paymentStatus || '').toLowerCase()) {
      case 'pending': return "px-3 py-1 inline-flex text-sm font-semibold rounded-full bg-yellow-100 text-yellow-800";
      case 'paid': return "px-3 py-1 inline-flex text-sm font-semibold rounded-full bg-green-100 text-green-800";
      case 'unpaid': return "px-3 py-1 inline-flex text-sm font-semibold rounded-full bg-red-100 text-red-800";
      case 'failed': return "px-3 py-1 inline-flex text-sm font-semibold rounded-full bg-orange-100 text-orange-800";
      case 'refunded': return "px-3 py-1 inline-flex text-sm font-semibold rounded-full bg-blue-200 text-blue-800";
      default: return "px-3 py-1 inline-flex text-sm font-semibold rounded-full bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg font-semibold">
        <span className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-600 mr-3"></span>
        Loading bookings...
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.container}>

        {/* Header */}
        <div className={styles.headerBox}>
          <div className={styles.headerFlex}>
            <div>
              <h1 className={styles.headerTitle}>Bookings Management</h1>
              <p className={styles.headerSubtitle}>Manage and track all vehicle bookings efficiently</p>
            </div>
            <div className={styles.headerButtons}>
              <button onClick={exportToCSV}
                  className={styles.exportButton} >
                  <FiDownload className="mr-2" />
                  Export CSV
              </button>
            </div>
          </div>
        </div>

        <div className={styles.filterBox}>
          <div className={styles.filterFlex}>
            <div className={styles.searchWrapper}>
              <FaSearch className={styles.searchIcon} size={20} />
              <input type="text" placeholder="Search bookings by user, driver, vehicle, or location..."
                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchInput} />
            </div>
            <div className={styles.selectWrapper}>
              <div className={styles.selectContainer}>
                <FaFilter className={styles.filterIcon} size={18} />
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
                  className={styles.select} >
                  <option value="">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div className={styles.selectContainer}>
                <select value={paymentFilter} onChange={(e) => setPaymentFilter(e.target.value)}
                  className={styles.selectPayment} >
                  <option value="">All Payments</option>
                  <option value="Paid">Paid</option>
                  <option value="Unpaid">Unpaid</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statContainer}>
              <div className={styles.statInnerContainer}>
                <FaCalendarAlt className="text-blue-600" size={28} />
              </div>
              <div className={styles.statTextWrapper}>
                <p className={styles.statTitle}>Total Bookings</p>
                <p className={styles.statValue}>{totalBookings}</p>
              </div>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-xl">
                <FaClock className="text-green-600" size={28} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Completed</p>
                <p className="text-3xl font-bold text-gray-900">{completedBookings}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-xl">
                <FaCarAlt className="text-purple-600" size={28} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">In Progress</p>
                <p className="text-3xl font-bold text-gray-900">{inProgressBookings}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-xl">
                <FaUser className="text-yellow-600" size={28} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Pending</p>
                <p className="text-3xl font-bold text-gray-900">{pendingBookings}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center">
              <div className="p-3 bg-emerald-100 rounded-xl">
                <span className="text-emerald-600 text-2xl font-bold">₹</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Revenue</p>
                <p className="text-3xl font-bold text-gray-900">₹{totalRevenue}</p>
              </div>
            </div>
          </div>
        </div>


        {/* Bookings Table */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
          <table className="w-full table-auto">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Booking Details</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Vehicle & Driver</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Route</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Schedule</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Price</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Payment</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Created At</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Completed At</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking._id} className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <div className="text-sm font-bold">#{booking._id}</div>
                    <div className="text-sm text-gray-600">{booking.user?.name || "—"}</div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-sm font-semibold">
                      {booking.vehicle?.vehicleType ? (
                        <>
                          <div className="text-blue-800 text-lg">{booking.vehicle.vehicleType}</div>
                          <div className="text-black text-md">{booking.vehicle.vehicleNumber}</div>
                        </>
                      ):(
                        "-"
                      )}   
                    </div>
                    <div className="text-md text-red-600 font-semibold">{booking.driver?.name || "—"}</div>
                  </td>
                  <td className="px-4 py-4">
                    <div>
                      <span className="text-green-600 font-semibold">{booking.pickupLocation || "—"}</span>
                        {" "}→{" "}
                      <span className="text-red-600 font-semibold">{booking.dropLocation || "—"}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div>{booking.date ? new Date(booking.date).toLocaleDateString() : "—"}</div>
                    <div className="text-gray-600">{booking.time || "—"}</div>
                  </td>
                  <td className="px-4 py-4 font-bold">
                    ₹{booking.price || 0}
                  </td>
                  <td className="px-4 py-4">
                    <span className={`${getStatusBadge(booking.status)} text-lg`}>
                      {booking.status || "Pending"}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`${getPaymentBadge(booking.paymentStatus)} text-lg`}>
                      {booking.paymentStatus || "Unpaid"}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    {booking.createdAt ? new Date(booking.createdAt).toLocaleString() : "—"}
                  </td>
                  <td className="px-4 py-4">
                    {booking.completedAt ? new Date(booking.completedAt).toLocaleString() : "—"}
                  </td>
                  <td className="px-4 py-4">
                    <button onClick={() => handleEdit(booking)} className="text-lg text-green-600 mr-2"><FaEdit /></button>
                    <button onClick={() => handleDelete(booking._id)} className="text-lg text-red-600"><FiTrash2 /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredBookings.length === 0 && (
            <div className="text-center py-16">
              <FaCarAlt className="mx-auto text-gray-400 mb-6" size={64} />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No bookings found</h3>
              <p className="text-gray-500">No bookings match your current search criteria</p>
            </div>
          )}
        </div>

        {/* Add/Edit Booking Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-screen overflow-y-auto shadow-2xl">
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingBooking ? 'Edit Booking' : 'Add New Booking'}
                  </h2>
                  <button onClick={() => setShowAddForm(false)} className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100">
                    <FaX size={24} />
                  </button>
                </div>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <FaUser className="mr-2" size={20} /> Booking Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                      {/* Pickup & Drop */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Pickup Location</label>
                        <input type="text" name="pickupLocation" value={formData.pickupLocation} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Drop Location</label>
                        <input type="text" name="dropLocation" value={formData.dropLocation} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl" />
                      </div>

                      {/* Date & Time */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                        <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Time</label>
                        <input type="text" name="time" value={formData.time} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl" />
                      </div>

                      {/* Price & Status */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Price</label>
                        <input type="number" name="price" value={formData.price} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                        <select name="status" value={formData.status} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl">
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Ongoing">In Progress</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>

                      {/* Payment Status */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Payment Status</label>
                        <select name="paymentStatus" value={formData.paymentStatus} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl">
                          <option value="Pending">Pending</option>
                          <option value="Paid">Paid</option>
                          <option value="Failed">Failed</option>
                          <option value="Refunded">Refunded</option>
                        </select>
                      </div>

                      {/* Driver */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Driver</label>
                        <select name="driver" value={formData.driver} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl">
                          <option value="">Select Driver</option>
                          {drivers.map(d => (
                            <option key={d._id} value={d._id}>{d.name}</option>
                          ))}
                        </select>
                      </div>

                      {/* Vehicle */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Vehicle</label>
                        <select name="vehicle" value={formData.vehicle} onChange={handleInputChange} 
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl">
                          <option value="">Select Vehicle</option>
                          {vehicles.map(v => (
                            <option key={v._id} value={v._id}>
                              {v.vehicleType} ({v.vehicleNumber})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Distance */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Distance (km)</label>
                        <input
                          type="number"
                          name="distance"
                          value={formData.distance}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl"
                          min={0}
                        />
                      </div>

                    </div>
                  </div>

                  <div className="flex justify-end space-x-4 pt-8 border-t border-gray-200">
                    <button type="button" onClick={() => setShowAddForm(false)} className="px-8 py-3 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl">Cancel</button>
                    <button type="button" onClick={handleSubmit} className="px-8 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-xl">
                      {editingBooking ? 'Update Booking' : 'Add Booking'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingsPage;