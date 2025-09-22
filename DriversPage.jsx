import React, { useState } from 'react';
import { 
  FiUser, 
  FiMail, 
  FiPhone, 
  FiTruck, 
  FiEdit, 
  FiTrash2, 
  FiPlus, 
  FiSearch,
  FiFilter,
  FiDownload,
  FiEye,
  FiEyeOff
} from 'react-icons/fi';

const DriversPage = () => {
  const [drivers, setDrivers] = useState([
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@logistics.com",
      password: "password123",
      phone: "+1 (555) 123-4567",
      licenseNumber: "DL12345678",
      vehicleType: "Truck",
      vehicleNumber: "TRK-001-XYZ"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      email: "sarah.j@logistics.com", 
      password: "securepass456",
      phone: "+1 (555) 987-6543",
      licenseNumber: "DL87654321",
      vehicleType: "Van",
      vehicleNumber: "VAN-002-ABC"
    },
    {
      id: 3,
      name: "Mike Davis",
      email: "mike.davis@logistics.com",
      password: "driver789",
      phone: "+1 (555) 456-7890",
      licenseNumber: "DL11223344",
      vehicleType: "Motorcycle",
      vehicleNumber: "MCY-003-DEF"
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterVehicle, setFilterVehicle] = useState('');
  const [showPasswords, setShowPasswords] = useState({});
  const [editingDriver, setEditingDriver] = useState(null);
  const [newDriver, setNewDriver] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    licenseNumber: '',
    vehicleType: '',
    vehicleNumber: ''
  });

  const vehicleTypes = ['Truck', 'Van', 'Motorcycle', 'Car', 'Bus'];

  const togglePasswordVisibility = (driverId) => {
    setShowPasswords(prev => ({
      ...prev,
      [driverId]: !prev[driverId]
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewDriver(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddDriver = () => {
    if (Object.values(newDriver).every(value => value.trim() !== '')) {
      const driver = {
        id: Date.now(), // Use timestamp for unique ID
        ...newDriver
      };
      setDrivers(prev => [...prev, driver]);
      setNewDriver({
        name: '',
        email: '',
        password: '',
        phone: '',
        licenseNumber: '',
        vehicleType: '',
        vehicleNumber: ''
      });
      setShowAddForm(false);
    } else {
      alert('Please fill in all fields');
    }
  };

  const handleDeleteDriver = (id) => {
    if (window.confirm('Are you sure you want to delete this driver?')) {
      setDrivers(prev => prev.filter(driver => driver.id !== id));
    }
  };

  const handleEditDriver = (driver) => {
    setEditingDriver(driver);
    setNewDriver(driver);
    setShowAddForm(true);
  };

  const handleUpdateDriver = () => {
    if (Object.values(newDriver).every(value => value.trim() !== '')) {
      setDrivers(prev => prev.map(driver => 
        driver.id === editingDriver.id ? newDriver : driver
      ));
      setNewDriver({
        name: '',
        email: '',
        password: '',
        phone: '',
        licenseNumber: '',
        vehicleType: '',
        vehicleNumber: ''
      });
      setEditingDriver(null);
      setShowAddForm(false);
    } else {
      alert('Please fill in all fields');
    }
  };

  const handleCancelEdit = () => {
    setEditingDriver(null);
    setNewDriver({
      name: '',
      email: '',
      password: '',
      phone: '',
      licenseNumber: '',
      vehicleType: '',
      vehicleNumber: ''
    });
    setShowAddForm(false);
  };

  const filteredDrivers = drivers.filter(driver => {
    const matchesSearch = driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         driver.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         driver.phone.includes(searchTerm);
    const matchesFilter = filterVehicle === '' || driver.vehicleType === filterVehicle;
    return matchesSearch && matchesFilter;
  });

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'License Number', 'Vehicle Type', 'Vehicle Number'];
    const csvContent = [
      headers.join(','),
      ...drivers.map(driver => [
        driver.name,
        driver.email,
        driver.phone,
        driver.licenseNumber,
        driver.vehicleType,
        driver.vehicleNumber
      ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'drivers.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Drivers Management</h1>
              <p className="text-gray-600 mt-1">Manage your fleet drivers and their information</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={exportToCSV}
                className="flex items-center px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <FiDownload className="mr-2" />
                Export CSV
              </button>
              <button 
                onClick={() => setShowAddForm(true)}
                className="flex items-center px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg"
              >
                <FiPlus className="mr-2" />
                Add Driver
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search drivers by name, email, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="lg:w-48">
              <div className="relative">
                <FiFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <select
                  value={filterVehicle}
                  onChange={(e) => setFilterVehicle(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                >
                  <option value="">All Vehicles</option>
                  {vehicleTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Add/Edit Driver Form Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingDriver ? 'Edit Driver' : 'Add New Driver'}
                  </h2>
                  <button 
                    onClick={handleCancelEdit}
                    className="text-gray-400 hover:text-gray-600 text-2xl"
                  >
                    ×
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={newDriver.name}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={newDriver.email}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Password *
                      </label>
                      <input
                        type="password"
                        name="password"
                        value={newDriver.password}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={newDriver.phone}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        License Number *
                      </label>
                      <input
                        type="text"
                        name="licenseNumber"
                        value={newDriver.licenseNumber}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Vehicle Type *
                      </label>
                      <select
                        name="vehicleType"
                        value={newDriver.vehicleType}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      >
                        <option value="">Select Vehicle Type</option>
                        {vehicleTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Vehicle Number *
                      </label>
                      <input
                        type="text"
                        name="vehicleNumber"
                        value={newDriver.vehicleNumber}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., TRK-001-XYZ"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="flex justify-end gap-3 pt-4">
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="px-6 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={editingDriver ? handleUpdateDriver : handleAddDriver}
                      className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg"
                    >
                      {editingDriver ? 'Update Driver' : 'Add Driver'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Drivers Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Driver Info
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Password
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    License
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vehicle Details
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredDrivers.map((driver) => (
                  <tr key={driver.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                          <FiUser className="text-white text-lg" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{driver.name}</div>
                          <div className="text-sm text-gray-500">ID: {driver.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center text-sm text-gray-900">
                          <FiMail className="mr-2 text-gray-400" />
                          {driver.email}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <FiPhone className="mr-2 text-gray-400" />
                          {driver.phone}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-sm text-gray-900 mr-2">
                          {showPasswords[driver.id] ? driver.password : '••••••••'}
                        </span>
                        <button
                          onClick={() => togglePasswordVisibility(driver.id)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          {showPasswords[driver.id] ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-900 font-mono bg-gray-100 px-2 py-1 rounded">
                        {driver.licenseNumber}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center">
                          <FiTruck className="mr-2 text-gray-400" />
                          <span className="text-sm text-gray-900">{driver.vehicleType}</span>
                        </div>
                        <div className="text-sm text-gray-500 font-mono">
                          {driver.vehicleNumber}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => handleEditDriver(driver)}
                          className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded transition-colors"
                        >
                          <FiEdit size={16} />
                        </button>
                        <button 
                          onClick={() => handleDeleteDriver(driver.id)}
                          className="text-red-600 hover:text-red-800 p-1 hover:bg-red-50 rounded transition-colors"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredDrivers.length === 0 && (
            <div className="text-center py-12">
              <FiUser className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No drivers found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm || filterVehicle ? 'Try adjusting your search or filter criteria.' : 'Get started by adding a new driver.'}
              </p>
            </div>
          )}
        </div>

        {/* Stats Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          Showing {filteredDrivers.length} of {drivers.length} drivers
        </div>
      </div>
    </div>
  );
};

export default DriversPage;