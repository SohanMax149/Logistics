import React, { useState } from 'react';
import { 
  FiTruck, 
  FiUser,
  FiEdit, 
  FiTrash2, 
  FiPlus, 
  FiSearch,
  FiFilter,
  FiDownload,
  FiCheckCircle,
  FiXCircle,
  FiCalendar,
  FiFileText,
  FiPackage
} from 'react-icons/fi';

const VehiclesPage = () => {
  const [vehicles, setVehicles] = useState([
    {
      id: 1,
      driverName: "John Smith",
      vehicleType: "Truck",
      vehicleNumber: "TRK-001-XYZ",
      capacity: "10 Tons",
      isAvailable: true,
      insuranceValidTill: "2025-12-15",
      rcBookNumber: "RC123456789"
    },
    {
      id: 2,
      driverName: "Sarah Johnson",
      vehicleType: "Van",
      vehicleNumber: "VAN-002-ABC",
      capacity: "2 Tons",
      isAvailable: false,
      insuranceValidTill: "2025-08-22",
      rcBookNumber: "RC987654321"
    },
    {
      id: 3,
      driverName: "Mike Davis",
      vehicleType: "Motorcycle",
      vehicleNumber: "MCY-003-DEF",
      capacity: "50 KG",
      isAvailable: true,
      insuranceValidTill: "2024-11-30",
      rcBookNumber: "RC555666777"
    },
    {
      id: 4,
      driverName: "Anna Wilson",
      vehicleType: "Bus",
      vehicleNumber: "BUS-004-GHI",
      capacity: "40 Passengers",
      isAvailable: true,
      insuranceValidTill: "2025-06-10",
      rcBookNumber: "RC111222333"
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterVehicle, setFilterVehicle] = useState('');
  const [filterAvailability, setFilterAvailability] = useState('');
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [newVehicle, setNewVehicle] = useState({
    driverName: '',
    vehicleType: '',
    vehicleNumber: '',
    capacity: '',
    isAvailable: true,
    insuranceValidTill: '',
    rcBookNumber: ''
  });

  const vehicleTypes = ['Truck', 'Van', 'Motorcycle', 'Car', 'Bus'];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewVehicle(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddVehicle = () => {
    const requiredFields = ['driverName', 'vehicleType', 'vehicleNumber', 'capacity', 'insuranceValidTill', 'rcBookNumber'];
    if (requiredFields.every(field => newVehicle[field] && newVehicle[field].toString().trim() !== '')) {
      const vehicle = {
        id: Date.now(),
        ...newVehicle
      };
      setVehicles(prev => [...prev, vehicle]);
      setNewVehicle({
        driverName: '',
        vehicleType: '',
        vehicleNumber: '',
        capacity: '',
        isAvailable: true,
        insuranceValidTill: '',
        rcBookNumber: ''
      });
      setShowAddForm(false);
    } else {
      alert('Please fill in all required fields');
    }
  };

  const handleDeleteVehicle = (id) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      setVehicles(prev => prev.filter(vehicle => vehicle.id !== id));
    }
  };

  const handleEditVehicle = (vehicle) => {
    setEditingVehicle(vehicle);
    setNewVehicle(vehicle);
    setShowAddForm(true);
  };

  const handleUpdateVehicle = () => {
    const requiredFields = ['driverName', 'vehicleType', 'vehicleNumber', 'capacity', 'insuranceValidTill', 'rcBookNumber'];
    if (requiredFields.every(field => newVehicle[field] && newVehicle[field].toString().trim() !== '')) {
      setVehicles(prev => prev.map(vehicle => 
        vehicle.id === editingVehicle.id ? newVehicle : vehicle ));
      setNewVehicle({
        driverName: '',
        vehicleType: '',
        vehicleNumber: '',
        capacity: '',
        isAvailable: true,
        insuranceValidTill: '',
        rcBookNumber: ''
      });
      setEditingVehicle(null);
      setShowAddForm(false);
    } else {
      alert('Please fill in all required fields');
    }
  };

  const handleCancelEdit = () => {
    setEditingVehicle(null);
    setNewVehicle({
      driverName: '',
      vehicleType: '',
      vehicleNumber: '',
      capacity: '',
      isAvailable: true,
      insuranceValidTill: '',
      rcBookNumber: ''
    });
    setShowAddForm(false);
  };

  const toggleAvailability = (id) => {
    setVehicles(prev => prev.map(vehicle => 
      vehicle.id === id ? { ...vehicle, isAvailable: !vehicle.isAvailable } : vehicle
    ));
  };

  const isInsuranceExpiring = (date) => {
    const today = new Date();
    const insuranceDate = new Date(date);
    const diffTime = insuranceDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 30 && diffDays >= 0;
  };

  const isInsuranceExpired = (date) => {
    const today = new Date();
    const insuranceDate = new Date(date);
    return insuranceDate < today;
  };

  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesSearch = vehicle.driverName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.capacity.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVehicleFilter = filterVehicle === '' || vehicle.vehicleType === filterVehicle;
    const matchesAvailabilityFilter = filterAvailability === '' || 
                                    (filterAvailability === 'available' && vehicle.isAvailable) ||
                                    (filterAvailability === 'unavailable' && !vehicle.isAvailable);
    return matchesSearch && matchesVehicleFilter && matchesAvailabilityFilter;
  });

  const exportToCSV = () => {
    const headers = ['Driver Name', 'Vehicle Type', 'Vehicle Number', 'Capacity', 'Available', 'Insurance Valid Till', 'RC Book Number'];
    const csvContent = [
      headers.join(','),
      ...vehicles.map(vehicle => [
        vehicle.driverName,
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
    a.download = 'vehicles.csv';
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
              <h1 className="text-3xl font-bold text-gray-900">Vehicle Management</h1>
              <p className="text-gray-600 mt-1">Manage your fleet vehicles and their details</p>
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
                Add Vehicle
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <FiTruck className="text-blue-600 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Vehicles</p>
                <p className="text-2xl font-bold text-gray-900">{vehicles.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <FiCheckCircle className="text-green-600 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Available</p>
                <p className="text-2xl font-bold text-gray-900">{vehicles.filter(v => v.isAvailable).length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-red-100 rounded-lg">
                <FiXCircle className="text-red-600 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">In Use</p>
                <p className="text-2xl font-bold text-gray-900">{vehicles.filter(v => !v.isAvailable).length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <FiCalendar className="text-yellow-600 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Insurance Expiring</p>
                <p className="text-2xl font-bold text-gray-900">
                  {vehicles.filter(v => isInsuranceExpiring(v.insuranceValidTill)).length}
                </p>
              </div>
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
                  placeholder="Search by driver name, vehicle number, or capacity..."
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
                  <option value="">All Vehicle Types</option>
                  {vehicleTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="lg:w-48">
              <select
                value={filterAvailability}
                onChange={(e) => setFilterAvailability(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
              >
                <option value="">All Status</option>
                <option value="available">Available</option>
                <option value="unavailable">In Use</option>
              </select>
            </div>
          </div>
        </div>

        {/* Add/Edit Vehicle Form Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}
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
                        Driver Name *
                      </label>
                      <input
                        type="text"
                        name="driverName"
                        value={newVehicle.driverName}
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
                        value={newVehicle.vehicleType}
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
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Vehicle Number *
                      </label>
                      <input
                        type="text"
                        name="vehicleNumber"
                        value={newVehicle.vehicleNumber}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., TRK-001-XYZ"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Capacity *
                      </label>
                      <input
                        type="text"
                        name="capacity"
                        value={newVehicle.capacity}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., 10 Tons, 50 KG, 40 Passengers"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Insurance Valid Till *
                      </label>
                      <input
                        type="date"
                        name="insuranceValidTill"
                        value={newVehicle.insuranceValidTill}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        RC Book Number *
                      </label>
                      <input
                        type="text"
                        name="rcBookNumber"
                        value={newVehicle.rcBookNumber}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., RC123456789"
                        required
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          name="isAvailable"
                          checked={newVehicle.isAvailable}
                          onChange={handleInputChange}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label className="ml-2 block text-sm text-gray-700">
                          Vehicle is currently available
                        </label>
                      </div>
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
                      onClick={editingVehicle ? handleUpdateVehicle : handleAddVehicle}
                      className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg"
                    >
                      {editingVehicle ? 'Update Vehicle' : 'Add Vehicle'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Vehicles Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Driver & Vehicle
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Specifications
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Insurance
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Documents
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredVehicles.map((vehicle) => (
                  <tr key={vehicle.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                          <FiTruck className="text-white text-lg" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{vehicle.driverName}</div>
                          <div className="text-sm text-gray-500 font-mono">{vehicle.vehicleNumber}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center text-sm text-gray-900">
                          <FiTruck className="mr-2 text-gray-400" />
                          {vehicle.vehicleType}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <FiPackage className="mr-2 text-gray-400" />
                          {vehicle.capacity}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleAvailability(vehicle.id)}
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                          vehicle.isAvailable 
                            ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                            : 'bg-red-100 text-red-800 hover:bg-red-200'
                        }`}
                      >
                        {vehicle.isAvailable ? (
                          <>
                            <FiCheckCircle className="mr-1" size={12} />
                            Available
                          </>
                        ) : (
                          <>
                            <FiXCircle className="mr-1" size={12} />
                            In Use
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center text-sm">
                          <FiCalendar className="mr-2 text-gray-400" />
                          <span className={`${
                            isInsuranceExpired(vehicle.insuranceValidTill) ? 'text-red-600 font-medium' :
                            isInsuranceExpiring(vehicle.insuranceValidTill) ? 'text-yellow-600 font-medium' :
                            'text-gray-900'
                          }`}>
                            {new Date(vehicle.insuranceValidTill).toLocaleDateString()}
                          </span>
                        </div>
                        {isInsuranceExpired(vehicle.insuranceValidTill) && (
                          <div className="text-xs text-red-600 font-medium">Expired</div>
                        )}
                        {isInsuranceExpiring(vehicle.insuranceValidTill) && !isInsuranceExpired(vehicle.insuranceValidTill) && (
                          <div className="text-xs text-yellow-600 font-medium">Expiring Soon</div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-sm text-gray-900">
                        <FiFileText className="mr-2 text-gray-400" />
                        <span className="font-mono bg-gray-100 px-2 py-1 rounded text-xs">
                          {vehicle.rcBookNumber}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => handleEditVehicle(vehicle)}
                          className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded transition-colors"
                        >
                          <FiEdit size={16} />
                        </button>
                        <button 
                          onClick={() => handleDeleteVehicle(vehicle.id)}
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
          
          {filteredVehicles.length === 0 && (
            <div className="text-center py-12">
              <FiTruck className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No vehicles found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm || filterVehicle || filterAvailability ? 'Try adjusting your search or filter criteria.' : 'Get started by adding a new vehicle.'}
              </p>
            </div>
          )}
        </div>

        {/* Stats Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          Showing {filteredVehicles.length} of {vehicles.length} vehicles
        </div>
      </div>
    </div>
  );
};

export default VehiclesPage;