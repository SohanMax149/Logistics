import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiTruck, FiEdit, FiTrash2, FiPlus, FiSearch, FiFilter, FiDownload,
  FiCheckCircle, FiXCircle, FiCalendar, FiFileText, FiPackage
} from 'react-icons/fi';
import { FaTruckLoading } from "react-icons/fa";
import { adminVehiclesStyles as styles } from '../assets/adminStyles';

const VehiclesPage = () => {
    const [vehicles, setVehicles] = useState([]);
    const [drivers, setDrivers] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterVehicle, setFilterVehicle] = useState('');
    const [filterAvailability, setFilterAvailability] = useState('');
    const [editingVehicle, setEditingVehicle] = useState(null);
    const [newVehicle, setNewVehicle] = useState({
        driver: '',
        vehicleType: '',
        vehicleNumber: '',
        capacity: '',
        isAvailable: true,
        insuranceValidTill: '',
        rcBookNumber: ''
    });
    const vehicleTypes = ['Mini Truck', 'Truck', 'Van', 'Small Van', 'Container'];

    useEffect(() => {
        fetchVehicles();
        fetchDrivers();
    }, []);

    const fetchVehicles = async () => {
        try {
            const res = await axios.get("http://localhost:4000/api/vehicles/getAllVehicles");
            setVehicles(res.data);
        } 
        catch (error) {
            console.error("Error fetching vehicles:", error);
        }
    };

    const fetchDrivers = async () => {
        try {
            const res = await axios.get("http://localhost:4000/api/drivers/");
            setDrivers(res.data);
        } 
        catch (error) {
            console.error("Error fetching drivers:", error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setNewVehicle(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleAddVehicle = async () => {
        try {
            const res = await axios.post(
                "http://localhost:4000/api/vehicles/addVehicle",
                { ...newVehicle, driver: newVehicle.driver }
            );
            setVehicles(prev => [...prev, res.data]);
            resetForm();
        } 
        catch (error) {
            console.error("Error adding vehicle:", error.response?.data || error);
        }
    };

    const handleUpdateVehicle = async () => {
        try {
            const res = await axios.put(
                `http://localhost:4000/api/vehicles/${editingVehicle._id}`,
                newVehicle
            );
            setVehicles(prev => prev.map(v => v._id === editingVehicle._id ? res.data : v));
            resetForm();
        } 
        catch (error) {
            console.error("Error updating vehicle:", error.response?.data || error);
        }
    };

    const handleDeleteVehicle = async (id) => {
        if (!window.confirm("Are you sure you want to delete this vehicle?")) return;
        try {
            await axios.delete(`http://localhost:4000/api/vehicles/${id}`);
            setVehicles(prev => prev.filter(v => v._id !== id));
        } 
        catch (error) {
            console.error("Error deleting vehicle:", error.response?.data || error);
        }
    };

    const handleEditVehicle = (vehicle) => {
        setEditingVehicle(vehicle);
        setNewVehicle({
            ...vehicle,
            driver: vehicle.driver?._id || ''
        });
        setShowAddForm(true);
    };

    const handleCancelEdit = () => {
        resetForm();
    };

    const resetForm = () => {
        setEditingVehicle(null);
        setNewVehicle({
            driver: '',
            vehicleType: '',
            vehicleNumber: '',
            capacity: '',
            isAvailable: true,
            insuranceValidTill: '',
            rcBookNumber: ''
        });
        setShowAddForm(false);
    };

    const toggleAvailability = async (vehicle) => {
        try {
            const res = await axios.put(
                `http://localhost:4000/api/vehicles/${vehicle._id}`,
                { ...vehicle, isAvailable: !vehicle.isAvailable, driver: vehicle.driver?._id || vehicle.driver }
            );
            setVehicles(prev => prev.map(v => v._id === vehicle._id ? res.data : v));
        } 
        catch (error) {
            console.error("Error toggling availability:", error.response?.data || error);
        }
    };

    const isInsuranceExpiring = (date) => {
        if (!date) return false;
        const today = new Date();
        const insuranceDate = new Date(date);
        const diffDays = Math.ceil((insuranceDate - today) / (1000 * 60 * 60 * 24));
        return diffDays <= 30 && diffDays >= 0;
    };

    const isInsuranceExpired = (date) => {
        if (!date) return false;
        return new Date(date) < new Date();
    };

    const filteredVehicles = vehicles.filter(vehicle => {
        const driverName = vehicle.driver?.name || "";
        const matchesSearch =
            driverName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            vehicle.vehicleNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            vehicle.capacity?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesVehicleFilter = filterVehicle === '' || vehicle.vehicleType === filterVehicle;
        const matchesAvailabilityFilter =
            filterAvailability === '' ||
            (filterAvailability === 'available' && vehicle.isAvailable) ||
            (filterAvailability === 'unavailable' && !vehicle.isAvailable);
        return matchesSearch && matchesVehicleFilter && matchesAvailabilityFilter;
    });

    const exportToCSV = () => {
        const headers = ['Driver', 'Vehicle Type', 'Vehicle Number', 'Capacity', 'Available', 'Insurance Valid Till', 'RC Book Number'];
        const csvContent = [
            headers.join(','),
            ...vehicles.map(vehicle => [
                vehicle.driver?.name || "N/A",
                vehicle.vehicleType,
                vehicle.vehicleNumber,
                vehicle.capacity,
                vehicle.isAvailable ? 'Yes' : 'No',
                vehicle.insuranceValidTill,
                vehicle.rcBookNumber
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'VehiclesData.csv';
        a.click();
        window.URL.revokeObjectURL(url);
    };

    return (
        <div className={styles.pageWrapper}>
            <div className={styles.container}>
                {/* Header */}
                <div className={styles.headerBox}>
                    <div className={styles.headerFlex}>
                        <div>
                            <h1 className={styles.headerTitle}>Vehicle Management</h1>
                            <p className={styles.headerSubtitle}>Manage your fleet vehicles and their details</p>
                        </div>
                        <div className={styles.headerButtonGroup}>
                            <button onClick={exportToCSV} className={styles.exportButton}>
                                <FiDownload className="mr-2" /> Export CSV
                            </button>
                            <button onClick={() => setShowAddForm(true)} className={styles.addButton}>
                                <FiPlus className="mr-2" /> Add Vehicle
                            </button>
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className={styles.statsGrid}>
                    <div className={styles.statCard}>
                        <div className={styles.statFlex}>
                            <div className={styles.statIconVehicleBox}><FiTruck className={styles.statIconVehicle} /></div>
                            <div className={styles.statTextBox}>
                                <p className={styles.statLabel}>Total Vehicles</p>
                                <p className={styles.statValue}>{vehicles.length}</p>
                            </div>
                        </div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statFlex}>
                            <div className={styles.statIconAvailableBox}><FiCheckCircle className={styles.statIconAvailable} /></div>
                            <div className={styles.statTextBox}>
                                <p className={styles.statLabel}>Available</p>
                                <p className={styles.statValue}>{vehicles.filter(v => v.isAvailable).length}</p>
                            </div>
                        </div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statFlex}>
                            <div className={styles.statIconInUseBox}><FaTruckLoading className={styles.statIconInUse} /></div>
                            <div className={styles.statTextBox}>
                                <p className={styles.statLabel}>In Use</p>
                                <p className={styles.statValue}>{vehicles.filter(v => !v.isAvailable).length}</p>
                            </div>
                        </div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statFlex}>
                            <div className={styles.statIconInsuranceBox}><FiCalendar className={styles.statIconAvailable} /></div>
                            <div className={styles.statTextBox}>
                                <p className={styles.statLabel}>Insurance Expiring</p>
                                <p className={styles.statValue}>{vehicles.filter(v => isInsuranceExpiring(v.insuranceValidTill)).length}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className={styles.filterBox}>
                    <div className={styles.filterFlex}>
                        <div className={styles.searchWrapper}>
                            <div className={styles.searchContainer}>
                                <FiSearch className={styles.searchIcon} />
                                <input type="text" placeholder="Search by driver name, vehicle number, or capacity..."
                                    value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                                    className={styles.searchInput} />
                            </div>
                        </div>
                        <div className={styles.filterWrapper}>
                            <div className={styles.filterContainer}>
                                <FiFilter className={styles.filterIcon} />
                                <select value={filterVehicle} onChange={(e) => setFilterVehicle(e.target.value)} className={styles.filterSelect}>
                                    <option value="">All Vehicle Types</option>
                                    {vehicleTypes.map(type => (<option key={type} value={type}>{type}</option>))}
                                </select>
                            </div>
                        </div>
                        <div className={styles.filterWrapper}>
                            <select value={filterAvailability} onChange={(e) => setFilterAvailability(e.target.value)} className={styles.filterSelect}>
                                <option value="">All Status</option>
                                <option value="available">Available</option>
                                <option value="unavailable">In Use</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Add/Edit Vehicle Form Modal */}
                {showAddForm && (
                    <div className={styles.modalOverlay}>
                        <div className={styles.modalBox}>
                            <div className={styles.modalContent}>
                                <div className={styles.modalHeader}>
                                    <h2 className={styles.modalTitle}>{editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}</h2>
                                    <button onClick={handleCancelEdit} className={styles.modalClose}>×</button>
                                </div>
                                <div className={styles.modalContainer}>
                                    <div className={styles.formGrid}>
                                        <div>
                                            <label className={styles.formLabel}>Driver *</label>
                                            <select name="driver" value={newVehicle.driver} onChange={handleInputChange} className={styles.formSelect} required>
                                                <option value="">Select Driver</option>
                                                {drivers.map(d => (<option key={d._id} value={d._id}>{d.name}</option>))}
                                            </select>
                                        </div>
                                        <div>
                                            <label className={styles.formLabel}>Vehicle Type *</label>
                                            <select name="vehicleType" value={newVehicle.vehicleType} onChange={handleInputChange} className={styles.formSelect} required>
                                                <option value="">Select Vehicle Type</option>
                                                {vehicleTypes.map(type => (<option key={type} value={type}>{type}</option>))}
                                            </select>
                                        </div>
                                        <div>
                                            <label className={styles.formLabel}>Vehicle Number *</label>
                                            <input type="text" name="vehicleNumber" value={newVehicle.vehicleNumber} onChange={handleInputChange} className={styles.formInput} required />
                                        </div>
                                        <div>
                                            <label className={styles.formLabel}>Capacity *</label>
                                            <input type="text" name="capacity" value={newVehicle.capacity} onChange={handleInputChange} className={styles.formInput} required />
                                        </div>
                                        <div>
                                            <label className={styles.formLabel}>Insurance Valid Till *</label>
                                            <input type="date" name="insuranceValidTill" value={newVehicle.insuranceValidTill} onChange={handleInputChange} className={styles.formInput} required />
                                        </div>
                                        <div>
                                            <label className={styles.formLabel}>RC Book Number *</label>
                                            <input type="text" name="rcBookNumber" value={newVehicle.rcBookNumber} onChange={handleInputChange} className={styles.formInput} required />
                                        </div>
                                        <div className={styles.checkboxContainer}>
                                            <div className={styles.checkboxFlex}>
                                                <input type="checkbox" name="isAvailable" checked={newVehicle.isAvailable} onChange={handleInputChange} className={styles.checkbox} />
                                                <label className={styles.checkboxLabel}>Vehicle is currently available</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={styles.formButtons}>
                                        <button type="button" onClick={handleCancelEdit} className={styles.cancelButton}>Cancel</button>
                                        <button type="button" onClick={editingVehicle ? handleUpdateVehicle : handleAddVehicle} className={styles.saveButton}>{editingVehicle ? 'Update Vehicle' : 'Add Vehicle'}</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Vehicles Table */}
                <div className={styles.tableWrapper}>
                    <div className={styles.tableScroll}>
                        <table className={styles.table}>
                            <thead className={styles.tableHead}>
                                <tr>
                                    <th className={styles.tableHeader}>Driver & Vehicle</th>
                                    <th className={styles.tableHeader}>Specifications</th>
                                    <th className={styles.tableHeader}>Status</th>
                                    <th className={styles.tableHeader}>Insurance</th>
                                    <th className={styles.tableHeader}>Documents</th>
                                    <th className={styles.tableHeader}>Actions</th>
                                </tr>
                            </thead>
                            <tbody className={styles.tableBody}>
                                {filteredVehicles.map(vehicle => (
                                    <tr key={vehicle._id} className={styles.table}>
                                        <td className={styles.cell}>
                                            <div className={styles.driverFlex}>
                                                <div className={styles.driverIconBox}><FiTruck className={styles.driverIcon} /></div>
                                                <div className={styles.driverTextBox}>
                                                    <div className={styles.driverName}>{vehicle.driver?.name || "N/A"}</div>
                                                    <div className={styles.driverNumber}>{vehicle.vehicleNumber}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className={styles.vehicleContainer}>
                                            <div className={styles.specSpace}>
                                                <div className={styles.vehicleTypeIconBox}><FiTruck className={styles.vehicleIcon} />{vehicle.vehicleType}</div>
                                                <div className={styles.vehicleCapacityIconBox}><FiPackage className={styles.vehicleIcon} />{vehicle.capacity}</div>
                                            </div>
                                        </td>
                                        <td className={styles.vehicleContainer}>
                                            <button onClick={() => toggleAvailability(vehicle)} className={`${styles.statusButton} ${vehicle.isAvailable ? 'bg-green-100 text-green-800 hover:bg-green-200' : 'bg-red-100 text-red-800 hover:bg-red-200'}`}>
                                                {vehicle.isAvailable ? <><FiCheckCircle className="mr-1" size={12} />Available</> : <><FaTruckLoading className="mr-1" size={12} />In Use</>}
                                            </button>
                                        </td>
                                        <td className={styles.vehicleContainer}>
                                            <div className={styles.specSpace}>
                                                <div className={styles.insuranceLine}>
                                                    <FiCalendar className={styles.vehicleIcon} />
                                                    <span className={`${isInsuranceExpired(vehicle.insuranceValidTill) ? 'text-red-600 font-medium' : isInsuranceExpiring(vehicle.insuranceValidTill) ? 'text-yellow-600 font-medium' : 'text-gray-900'}`}>
                                                        {vehicle.insuranceValidTill ? new Date(vehicle.insuranceValidTill).toLocaleDateString() : 'N/A'}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className={styles.vehicleContainer}>
                                            <div className={styles.vehicleTypeIconBox}><FiFileText className={styles.vehicleIcon} />{vehicle.rcBookNumber}</div>
                                        </td>
                                        <td className={styles.vehicleContainer}>
                                            <div className={styles.actionsFlex}>
                                                <button onClick={() => handleEditVehicle(vehicle)} className={styles.editButton}><FiEdit size={16} /></button>
                                                <button onClick={() => handleDeleteVehicle(vehicle._id)} className={styles.deleteButton}><FiTrash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {filteredVehicles.length === 0 && (
                        <div className={styles.noDataWrapper}>
                            <FiTruck className={styles.noDataIcon} />
                            <h3 className={styles.noDataTitle}>No vehicles found</h3>
                            <p className={styles.noDataText}>{searchTerm || filterVehicle || filterAvailability ? 'Try adjusting your search or filter criteria.' : 'Get started by adding a new vehicle.'}</p>
                        </div>
                    )}
                </div>

                <div className={styles.footer}>Showing {filteredVehicles.length} of {vehicles.length} vehicles</div>
            </div>
        </div>
    );
};

export default VehiclesPage;
