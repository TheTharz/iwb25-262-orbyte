import React, { useState, useEffect } from "react";
import { Plus, Filter, Search, Download } from "lucide-react";
import BikeForm from "../../components/Admin/BikeForm";
import BikeTable from "../../components/Admin/BikeTable";
import type { Bike, Station } from "../../types/adminBikeTypes";
import { bikeApi } from "../../api/services/bikeApi";

type FilterType = "all" | "active" | "inactive" | "reserved" | "maintenance";

const BikeAdmin: React.FC = () => {
  const [bikes, setBikes] = useState<Bike[]>([]);
  const [stations, setStations] = useState<Station[]>([]);
  const [filteredBikes, setFilteredBikes] = useState<Bike[]>([]);
  const [editingBike, setEditingBike] = useState<Bike | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<FilterType>("all");

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    filterBikes();
  }, [bikes, searchTerm, filterType]);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const [bikesResponse, stationsResponse] = await Promise.all([
        bikeApi.getBikes(),
        bikeApi.getStations()
      ]);
      setBikes(bikesResponse.data.data || []);
      setStations(stationsResponse.data.data || []);
    } catch (err) {
      console.error("Failed to fetch data", err);
    } finally {
      setLoading(false);
    }
  };

  const filterBikes = () => {
    let filtered = bikes;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(bike => 
        bike.modelName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bike.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bike.bikeId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    switch (filterType) {
      case "active":
        filtered = filtered.filter(bike => bike.isActive);
        break;
      case "inactive":
        filtered = filtered.filter(bike => !bike.isActive);
        break;
      case "reserved":
        filtered = filtered.filter(bike => bike.isReserved);
        break;
      case "maintenance":
        filtered = filtered.filter(bike => bike.isFlaggedForMaintenance);
        break;
      default:
        // "all" - no additional filtering
        break;
    }

    setFilteredBikes(filtered);
  };

  const handleAdd = async (newBike: any) => {
    try {
      await bikeApi.createBike(newBike);
      await fetchInitialData();
      setShowForm(false);
    } catch (err) {
      console.error("Failed to add bike", err);
    }
  };

  const handleUpdate = async (updatedBike: any) => {
    try {
      if (editingBike) {
        await bikeApi.updateBike(editingBike.bikeId, updatedBike);
        await fetchInitialData();
        setEditingBike(null);
        setShowForm(false);
      }
    } catch (err) {
      console.error("Failed to update bike", err);
    }
  };

  const handleDelete = async (bikeId: string) => {
    if (!confirm("Are you sure you want to permanently delete this bike?")) {
      return;
    }
    
    try {
      await bikeApi.deleteBike(bikeId);
      setBikes(prev => prev.filter(bike => bike.bikeId !== bikeId));
    } catch (err) {
      console.error("Failed to delete bike", err);
    }
  };

  const handleSoftDelete = async (bikeId: string) => {
    if (!confirm("Are you sure you want to deactivate this bike?")) {
      return;
    }

    try {
      await bikeApi.softDeleteBike(bikeId);
      setBikes(prev => prev.map(bike => 
        bike.bikeId === bikeId ? { ...bike, isActive: false } : bike
      ));
    } catch (err) {
      console.error("Failed to deactivate bike", err);
    }
  };

  const handleRestore = async (bikeId: string) => {
    try {
      await bikeApi.restoreBike(bikeId);
      setBikes(prev => prev.map(bike => 
        bike.bikeId === bikeId ? { ...bike, isActive: true } : bike
      ));
    } catch (err) {
      console.error("Failed to restore bike", err);
    }
  };

  const handleReserve = async (bikeId: string) => {
    try {
      await bikeApi.reserveBike(bikeId);
      setBikes(prev => prev.map(bike => 
        bike.bikeId === bikeId ? { ...bike, isReserved: true } : bike
      ));
    } catch (err) {
      console.error("Failed to reserve bike", err);
    }
  };

  const handleRelease = async (bikeId: string) => {
    try {
      await bikeApi.releaseBike(bikeId);
      setBikes(prev => prev.map(bike => 
        bike.bikeId === bikeId ? { ...bike, isReserved: false } : bike
      ));
    } catch (err) {
      console.error("Failed to release bike", err);
    }
  };

  const handleEdit = (bike: Bike) => {
    setEditingBike(bike);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingBike(null);
    setShowForm(false);
  };

  // Calculate stats
  const stats = {
    total: bikes.length,
    active: bikes.filter(b => b.isActive).length,
    reserved: bikes.filter(b => b.isReserved).length,
    maintenance: bikes.filter(b => b.isFlaggedForMaintenance).length,
    avgBattery: bikes.length > 0 ? Math.round(bikes.reduce((acc, b) => acc + b.batteryLevel, 0) / bikes.length) : 0
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center w-full">
        <div className="text-center w-full">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto mb-4"></div>
          <p className="text-slate-300">Loading bikes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full w-full">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">🚴</span>
              </div>
              <h1 className="text-2xl font-bold text-white">Bike Admin</h1>
            </div>
            <button
              onClick={() => {
                setEditingBike(null);
                setShowForm(true);
              }}
              className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 shadow-lg"
            >
              <Plus size={20} />
              <span>Add Bike</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: "Total Bikes", value: stats.total, color: "from-blue-500 to-cyan-500", icon: "🚴" },
            { label: "Active", value: stats.active, color: "from-green-500 to-emerald-500", icon: "✅" },
            { label: "Reserved", value: stats.reserved, color: "from-orange-500 to-yellow-500", icon: "🔒" },
            { label: "Maintenance", value: stats.maintenance, color: "from-red-500 to-pink-500", icon: "🔧" },
            { label: "Avg Battery", value: `${stats.avgBattery}%`, color: "from-purple-500 to-indigo-500", icon: "🔋" }
          ].map((stat, idx) => (
            <div key={idx} className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl p-4">
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-r ${stat.color} mb-3`}>
                <span className="text-lg">{stat.icon}</span>
              </div>
              <h3 className="text-slate-300 text-sm font-medium">{stat.label}</h3>
              <p className="text-white text-2xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filters & Search */}
        <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search bikes by model, brand, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter size={16} className="text-slate-400" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value as FilterType)}
                  className="bg-slate-900 border border-slate-600 rounded-lg text-white px-3 py-2 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                >
                  <option value="all">All Bikes</option>
                  <option value="active">Active Only</option>
                  <option value="inactive">Inactive Only</option>
                  <option value="reserved">Reserved Only</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>

              <button
                onClick={() => {/* Export functionality */}}
                className="flex items-center space-x-2 px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
              >
                <Download size={16} />
                <span>Export</span>
              </button>
            </div>
          </div>

          {/* Results count */}
          <div className="mt-3 pt-3 border-t border-slate-600">
            <p className="text-slate-400 text-sm">
              Showing {filteredBikes.length} of {bikes.length} bikes
              {searchTerm && <span> for "{searchTerm}"</span>}
              {filterType !== "all" && <span> ({filterType})</span>}
            </p>
          </div>
        </div>

        {/* Table */}
        <BikeTable
          bikes={filteredBikes}
          stations={stations}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onSoftDelete={handleSoftDelete}
          onRestore={handleRestore}
          onReserve={handleReserve}
          onRelease={handleRelease}
        />
      </div>

      {/* Modal Form */}
      {showForm && (
        <BikeForm
          bike={editingBike}
          stations={stations}
          onSave={editingBike ? handleUpdate : handleAdd}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
};

export default BikeAdmin;