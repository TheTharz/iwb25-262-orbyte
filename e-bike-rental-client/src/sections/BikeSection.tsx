import React, { useState, useEffect, useMemo } from 'react';
import { Search, Grid3X3, List } from 'lucide-react';
import BikeCard from '../components/BikeCard';
import BikeBookingPopup from '../components/BikeBookingPopup';
import { useLoader } from '../utils/useLoader';
import api from '../api/api';
import { useAlert } from '../utils/AlertContext';

interface BikeSectionProps {
  locationId: string;
}

export interface Bike {
  bikeId: string;
  stationId: string;
  brand: string;
  modelName: string;
  description: string;
  imageUrl?: string;
  isReserved: boolean;
  batteryLevel?: number;
  maxSpeed?: number;
  rangeKm?: number;
  weightKg?: number;
  createdAt: { year: number; month: number; day: number; hour: number; minute: number; second: number };
  updatedAt: { year: number; month: number; day: number; hour: number; minute: number; second: number };
}

const BikeSection: React.FC<BikeSectionProps> = ({ locationId }) => {
  const [bikesInLocation, setBikesInLocation] = useState<Bike[]>([]);
  const [showAvailableOnly, setShowAvailableOnly] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('modelName');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [_selectedBikeId, setSelectedBikeId] = useState<string | null>(null);
  const [selectedBike, setSelectedBike] = useState<Bike | null>(null);
  const { showLoader, hideLoader } = useLoader();
  const [loading, setLoading] = useState(true);
  const {showAlert} =useAlert();

  useEffect(() => {
    const fetchBikes = async () => {
      showLoader();
        try {
        const res = await api.getBikesByStation(locationId, 50, 0);
        setBikesInLocation(res.data.data || []);
      } catch (err) {
        showAlert('error', "Failed to fetch bikes. Please try again later.");
      } finally {
        hideLoader();
        setLoading(false);
      }
    };
    fetchBikes();
  }, [locationId]);

    useEffect(() => {
    if (selectedBike) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedBike]);

  const filteredAndSortedBikes = useMemo(() => {
    const filtered = bikesInLocation.filter(bike => {
      const availabilityMatch = !showAvailableOnly || !bike.isReserved;
      const searchMatch =
        searchTerm === '' ||
        bike.modelName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bike.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bike.description.toLowerCase().includes(searchTerm.toLowerCase());
      return availabilityMatch && searchMatch;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'modelName':
          return a.modelName.localeCompare(b.modelName);
        case 'brand':
          return a.brand.localeCompare(b.brand);
        case 'availability':
          return Number(!b.isReserved) - Number(!a.isReserved);
        default:
          return 0;
      }
    });

    return filtered;
  }, [bikesInLocation, showAvailableOnly, searchTerm, sortBy]);

  const handleRentBike = (bikeId: string) => {
    //alert(bikeId);
    setSelectedBikeId(bikeId);
    setSelectedBike(bikesInLocation.find(bike => bike.bikeId === bikeId) || null);
    console.log(selectedBike);
  };

  if (loading) {
    return <div className="text-center text-white py-20">Loading bikes...</div>;
  }

  if (bikesInLocation.length === 0) {
    return (
      <div className="text-center py-20 bg-black backdrop-blur-sm rounded-3xl border border-purple-500/20 w-full">
        <div className="text-6xl mb-4">🚲</div>
        <h3 className="text-2xl font-bold text-white mb-2">No bikes at this location</h3>
        <p className="text-gray-400">This location doesn't have any bikes available yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 w-full">
      <div className="bg-black backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search bikes, brand..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showAvailableOnly}
                onChange={e => setShowAvailableOnly(e.target.checked)}
                className="w-4 h-4 text-cyan-500 bg-slate-700 border-slate-600 rounded focus:ring-cyan-500 focus:ring-2"
              />
              <span className="text-sm text-gray-300 font-medium">Available only</span>
            </label>

            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-slate-700/50 border border-slate-600/30 text-white px-3 py-1 rounded-xl"
            >
              <option value="modelName">Model Name</option>
              <option value="brand">Brand</option>
              <option value="availability">Availability</option>
            </select>


            <div className="flex items-center bg-slate-700/50 rounded-xl p-1 border border-slate-600/30">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-cyan-500 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-cyan-500 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {filteredAndSortedBikes.length === 0 ? (
        <div className="text-center py-20 bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-purple-500/20">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-2xl font-bold text-white mb-2">No bikes match your criteria</h3>
          <p className="text-gray-400">Try adjusting your filters to see more options</p>
          <button
            onClick={() => {
              setShowAvailableOnly(false);
              setSearchTerm('');
            }}
            className="mt-4 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-xl font-semibold hover:from-cyan-600 hover:to-purple-700 transition-all"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
          {filteredAndSortedBikes.map(bike => (
            <BikeCard key={bike.bikeId} bike={bike} onRent={handleRentBike} viewMode={viewMode} />
          ))}
        </div>
      )}
        {selectedBike && (
            <BikeBookingPopup
            bike={selectedBike}
            startLocation={locationId}
            onClose={() => setSelectedBike(null)}
            />
        )}
    </div>
  );
};

export default BikeSection;
