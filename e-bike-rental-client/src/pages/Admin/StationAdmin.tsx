import React, { useState, useEffect } from "react";
import { Plus, MapPin } from "lucide-react";
import StationForm from "../../components/Admin/StationForm";
import StationTable from "../../components/Admin/StationTable";
import { bikeApi } from "../../api/services/bikeApi";

type Station = {
  stationId: string;
  name: string;
  address: string;
  latitude: string;
  longitude: string;
  availableBikes: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

type FilterType = "all" | "active" | "inactive" | "full" | "empty";

const StationAdmin: React.FC = () => {
  const [stations, setStations] = useState<Station[]>([]);
  const [filteredStations, setFilteredStations] = useState<Station[]>([]);
  const [editingStation, setEditingStation] = useState<Station | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchTerm, _setSearchTerm] = useState("");
  const [filterType, _setFilterType] = useState<FilterType>("all");

  useEffect(() => {
    fetchStations();
  }, []);

  useEffect(() => {
    filterStations();
  }, [stations, searchTerm, filterType]);

  const fetchStations = async () => {
    try {
      setLoading(true);
      const response = await bikeApi.getStations();
      setStations(response.data.data || []);
    } catch (err) {
      console.error("Failed to fetch stations", err);
    } finally {
      setLoading(false);
    }
  };

  const filterStations = () => {
    let filtered = stations;
    if (searchTerm) {
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.stationId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    switch (filterType) {
      case "active": filtered = filtered.filter(s => s.isActive); break;
      case "inactive": filtered = filtered.filter(s => !s.isActive); break;
      case "empty": filtered = filtered.filter(s => s.availableBikes === 0); break;
    }
    setFilteredStations(filtered);
  };

  const handleAdd = async (newStation: Omit<Station, "stationId" | "availableBikes" | "isActive" | "createdAt" | "updatedAt">) => {
    try {
      await bikeApi.addStation(newStation);
      await fetchStations();
      setShowForm(false);
    } catch (err) {
      console.error("Failed to add station", err);
    }
  };

  const handleEdit = (station: Station) => {
    setEditingStation(station);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingStation(null);
    setShowForm(false);
  };

  // const handleDelete = async (stationId: string) => {
  //   if (!confirm("Are you sure you want to permanently delete this station?")) return;
  //   // implement API if exists
  //   setStations(prev => prev.filter(s => s.stationId !== stationId));
  // };

  // const handleToggleStatus = async (stationId: string) => {
  //   setStations(prev =>
  //     prev.map(s => (s.stationId === stationId ? { ...s, isActive: !s.isActive } : s))
  //   );
  // };

  // const stats = {
  //   total: stations.length,
  //   active: stations.filter(s => s.isActive).length,
  //   totalBikes: stations.reduce((acc, s) => acc + s.availableBikes, 0)
  // };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center w-full">
        <div className="text-center w-full">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto mb-4"></div>
          <p className="text-slate-300">Loading stations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full w-full">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
              <MapPin size={20} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Station Admin</h1>
          </div>
          <button
            onClick={() => { setEditingStation(null); setShowForm(true); }}
            className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-lg"
          >
            <Plus size={20} />
            <span>Add Station</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <StationTable
          stations={filteredStations}
          onEdit={handleEdit}
        />
      </div>

      {showForm && (
        <StationForm
          station={editingStation}
          onSave={handleAdd}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
};

export default StationAdmin;
