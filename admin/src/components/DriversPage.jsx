import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FiMail,
  FiPhone,
  FiEdit,
  FiTrash2,
  FiPlus,
  FiSearch,
  FiFilter,
  FiDownload,
} from "react-icons/fi";
import { adminDriversStyles } from "../assets/adminStyles";

const DriversPage = () => {
  const [drivers, setDrivers] = useState([]);
  const [driverTrips, setDriverTrips] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [filterVehicle, setFilterVehicle] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingDriver, setEditingDriver] = useState(null);
  const [newDriver, setNewDriver] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    licenseNumber: "",
    vehicleType: "",
    vehicleNumber: "",
  });

  // Fetch drivers and trips together
  const fetchDriversAndTrips = async () => {
    try {
      const [driversRes, bookingsRes] = await Promise.all([
        axios.get("http://localhost:4000/api/drivers"),
        axios.get("http://localhost:4000/api/bookings"),
      ]);

      setDrivers(driversRes.data);

      // Compute trips per driver
      const tripsCount = {};
      bookingsRes.data.forEach((trip) => {
        if (trip.driver) {
          tripsCount[trip.driver] = (tripsCount[trip.driver] || 0) + 1;
        }
      });
      setDriverTrips(tripsCount);
    } catch (error) {
      console.error("Error fetching drivers or trips:", error);
    }
  };

  useEffect(() => {
    fetchDriversAndTrips();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setNewDriver({ ...newDriver, [e.target.name]: e.target.value });
  };

  // Add or update driver
  const handleSaveDriver = async () => {
    try {
      if (editingDriver) {
        await axios.put(
          `http://localhost:4000/api/drivers/${editingDriver._id}`,
          newDriver
        );
      } else {
        await axios.post("http://localhost:4000/api/drivers/register", newDriver);
      }

      await fetchDriversAndTrips();

      setShowForm(false);
      setEditingDriver(null);
      setNewDriver({
        name: "",
        email: "",
        password: "",
        phone: "",
        licenseNumber: "",
        vehicleType: "",
        vehicleNumber: "",
      });
    } catch (error) {
      console.error("Error saving driver:", error);
      alert(error.response?.data?.message || "Failed to save driver.");
    }
  };

  // Edit driver
  const handleEditDriver = (driver) => {
    setEditingDriver(driver);
    setNewDriver({ ...driver, password: "" });
    setShowForm(true);
  };

  // Delete driver
  const handleDeleteDriver = async (id) => {
    if (!window.confirm("Are you sure you want to delete this driver?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/drivers/${id}`);
      await fetchDriversAndTrips();
    } catch (error) {
      console.error("Error deleting driver:", error);
      alert(error.response?.data?.message || "Failed to delete driver.");
    }
  };

  // Filtering
  const filteredDrivers = drivers.filter((driver) => {
    const matchesSearch =
      driver.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.phone?.includes(searchTerm);

    const matchesFilter =
      filterVehicle === "" || driver.vehicleType === filterVehicle;

    return matchesSearch && matchesFilter;
  });

  // Export CSV
  const exportToCSV = () => {
    const headers = [
      "Name",
      "Email",
      "Phone",
      "License Number",
      "Vehicle Type",
      "Vehicle Number",
      "Rating",
      "Available",
      "Trips Done",
    ];

    const csvContent = [
      headers.join(","),
      ...drivers.map((driver) =>
        [
          driver.name,
          driver.email,
          driver.phone,
          driver.licenseNumber,
          driver.vehicleType,
          driver.vehicleNumber,
          driver.rating || "N/A",
          driver.isAvailable ? "Yes" : "No",
          driverTrips[driver._id] || 0,
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "DriversData.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className={adminDriversStyles.pageWrapper}>
      <div className={adminDriversStyles.container}>
        {/* Header */}
        <div className={adminDriversStyles.headerBox}>
          <div>
            <h1 className={adminDriversStyles.headerTitle}>Drivers Management</h1>
            <p className={adminDriversStyles.headerSubtitle}>
              View and manage drivers
            </p>
          </div>
          <div className={adminDriversStyles.exportCSVButtonContainer}>
            <button onClick={exportToCSV} className={adminDriversStyles.button}>
              <FiDownload className="mr-2" /> Export CSV
            </button>
            <button
              onClick={() => {
                setShowForm(true);
                setEditingDriver(null);
              }}
              className={adminDriversStyles.exportCSV}
            >
              <FiPlus className="mr-2" /> Add Driver
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className={adminDriversStyles.filterBox}>
          <div className={adminDriversStyles.searchWrapper}>
            <FiSearch className={adminDriversStyles.searchIcon} />
            <input
              type="text"
              placeholder="Search drivers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={adminDriversStyles.searchInput}
            />
          </div>
          <div className={adminDriversStyles.filterWrapper}>
            <FiFilter className={adminDriversStyles.filterIcon} />
            <select
              value={filterVehicle}
              onChange={(e) => setFilterVehicle(e.target.value)}
              className={adminDriversStyles.filterSelect}
            >
              <option value="">All Vehicles</option>
              <option value="Mini Truck">Mini Truck</option>
              <option value="Truck">Truck</option>
              <option value="Van">Van</option>
              <option value="Motorcycle">Motorcycle</option>
            </select>
          </div>
        </div>

        {/* Add/Edit Driver Form (Modal) */}
        {showForm && (
          <div className={adminDriversStyles.editWrapper}>
            <div className={adminDriversStyles.editContainer}>
              <h2 className={adminDriversStyles.editLabel}>
                {editingDriver ? "Edit Driver" : "Add Driver"}
              </h2>
              <div className={adminDriversStyles.editSubContainer}>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={newDriver.name}
                  onChange={handleChange}
                  className={adminDriversStyles.editHeader}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={newDriver.email}
                  onChange={handleChange}
                  className={adminDriversStyles.editHeader}
                />
                {!editingDriver && (
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={newDriver.password}
                    onChange={handleChange}
                    className={adminDriversStyles.editHeader}
                  />
                )}
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone"
                  value={newDriver.phone}
                  onChange={handleChange}
                  className={adminDriversStyles.editHeader}
                />
                <input
                  type="text"
                  name="licenseNumber"
                  placeholder="License Number"
                  value={newDriver.licenseNumber}
                  onChange={handleChange}
                  className={adminDriversStyles.editHeader}
                />
                <input
                  type="text"
                  name="vehicleType"
                  placeholder="Vehicle Type"
                  value={newDriver.vehicleType}
                  onChange={handleChange}
                  className={adminDriversStyles.editHeader}
                />
                <input
                  type="text"
                  name="vehicleNumber"
                  placeholder="Vehicle Number"
                  value={newDriver.vehicleNumber}
                  onChange={handleChange}
                  className={adminDriversStyles.editHeader}
                />
              </div>
              <div className={adminDriversStyles.editButtonContainer}>
                <button
                  onClick={() => setShowForm(false)}
                  className={adminDriversStyles.cancelButton}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveDriver}
                  className={adminDriversStyles.saveButton}
                >
                  {editingDriver ? "Update" : "Save"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Drivers Table */}
        <div className={adminDriversStyles.tableWrapper}>
          <table className={adminDriversStyles.table}>
            <thead className={adminDriversStyles.tableHead}>
              <tr>
                <th className={adminDriversStyles.tableHeader}>Name</th>
                <th className={adminDriversStyles.tableHeader}>Email / Phone</th>
                <th className={adminDriversStyles.tableHeader}>License</th>
                <th className={adminDriversStyles.tableHeader}>Vehicle</th>
                <th className={adminDriversStyles.tableHeader}>Status</th>
                <th className={adminDriversStyles.tableHeader}>Trips Done</th>
                <th className={adminDriversStyles.tableHeader}>Actions</th>
              </tr>
            </thead>
            <tbody className={adminDriversStyles.tableBody}>
              {filteredDrivers.length > 0 ? (
                filteredDrivers.map((driver) => (
                  <tr key={driver._id} className={adminDriversStyles.tableRow}>
                    <td className={adminDriversStyles.tableCellName}>
                      {driver.name}
                    </td>
                    <td className={adminDriversStyles.tableCell}>
                      <div className={adminDriversStyles.tableCellEmail}>
                        <FiMail className={adminDriversStyles.tableCellIcon} />{" "}
                        {driver.email}
                      </div>
                      <div className={adminDriversStyles.tableCellPhone}>
                        <FiPhone className={adminDriversStyles.tableCellIcon} />{" "}
                        {driver.phone}
                      </div>
                    </td>
                    <td className={adminDriversStyles.tableCellMono}>
                      {driver.licenseNumber}
                    </td>
                    <td className={adminDriversStyles.tableCellVehicle}>
                      {driver.vehicleType} - {driver.vehicleNumber}
                    </td>
                    <td className={adminDriversStyles.tableCellStatus}>
                      {driver.isAvailable ? (
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                          Available
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold">
                          Unavailable
                        </span>
                      )}
                    </td>
                    <td className={adminDriversStyles.tableCell}>
                      {driver.tripsDone}
                    </td>
                    <td className={adminDriversStyles.tableEditIcon}>
                      <button
                        onClick={() => handleEditDriver(driver)}
                        className={adminDriversStyles.tableEditButton}
                      >
                        <FiEdit />
                      </button>
                      <button
                        onClick={() => handleDeleteDriver(driver._id)}
                        className={adminDriversStyles.tableDeleteButton}
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className={adminDriversStyles.noData}>
                    No drivers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DriversPage;