import React, { useState } from 'react';
import { Star, Zap, Battery, Clock, Gauge, Weight } from 'lucide-react';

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

interface BikeCardProps {
  bike: Bike;
  onRent: (bikeId: string) => void;
  viewMode?: 'grid' | 'list';
}

const BikeCard: React.FC<BikeCardProps> = ({ bike, onRent, viewMode = 'grid' }) => {
  const [_isHovered, setIsHovered] = useState(false);

  const handleRentClick = () => {
    onRent(bike.bikeId);
  };

  if (viewMode === 'list') {
    return (
      <div className="group relative bg-black backdrop-blur-sm rounded-2xl overflow-hidden border border-purple-500/20 shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
        <div className="flex flex-col md:flex-row">
          <div className="relative overflow-hidden md:w-80 h-48 md:h-auto">
            <img
              src={bike.imageUrl}
              alt={bike.modelName}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${
              !bike.isReserved ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' 
              : 'bg-red-500 text-white shadow-lg shadow-red-500/30'
            }`}>
              {!bike.isReserved ? 'Available' : 'Rented'}
            </div>
            <div className="absolute top-4 left-4 flex items-center gap-1 bg-slate-900/80 backdrop-blur-sm rounded-full px-2 py-1">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-semibold text-white">★</span>
            </div>
          </div>
          <div className="flex-1 p-6 space-y-4">
            <h3 className="text-2xl font-bold text-white">{bike.modelName}</h3>
            <p className="text-gray-300 leading-relaxed">{bike.description}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center gap-2 text-gray-300">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="font-semibold text-emerald-400">Price N/A</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Battery className="w-4 h-4 text-green-400" />
                <span>{bike.batteryLevel ?? '-'}%</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Clock className="w-4 h-4 text-orange-400" />
                <span>N/A</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Gauge className="w-4 h-4 text-blue-400" />
                <span>{bike.maxSpeed ?? '-'} km/h</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Weight className="w-4 h-4 text-gray-400" />
                <span>{bike.weightKg ?? '-'} kg</span>
              </div>
            </div>
            <button 
              onClick={handleRentClick}
              className={`cursor-pointer px-8 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                !bike.isReserved 
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:from-cyan-600 hover:to-purple-700 hover:scale-105 shadow-lg hover:shadow-xl shadow-purple-500/30' 
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
              disabled={bike.isReserved}
            >
              {!bike.isReserved ? 'Rent Now' : 'Currently Rented'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="group relative bg-black backdrop-blur-sm rounded-3xl overflow-hidden border border-purple-500/20 shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 transform hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden h-48">
        <img
          src={bike.imageUrl}
          alt={bike.modelName}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${!bike.isReserved ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 'bg-red-500 text-white shadow-lg shadow-red-500/30'}`}>
          {!bike.isReserved ? 'Available' : 'Rented'}
        </div>
      </div>
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-bold text-white">{bike.modelName}</h3>
        <p className="text-sm text-gray-300">{bike.description}</p>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-gray-300"><Battery className="w-4 h-4 text-green-400" /><span>{bike.batteryLevel ?? '-'}%</span></div>
          <div className="flex items-center gap-2 text-gray-300"><Gauge className="w-4 h-4 text-blue-400" /><span>{bike.maxSpeed ?? '-'} km/h</span></div>
          <div className="flex items-center gap-2 text-gray-300"><Weight className="w-4 h-4 text-gray-400" /><span>{bike.weightKg ?? '-'} kg</span></div>
        </div>
        <button
          onClick={handleRentClick}
          className={`cursor-pointer w-full py-3 px-4 rounded-2xl font-semibold transition-all duration-300 transform ${!bike.isReserved ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-white hover:from-cyan-600 hover:to-teal-600 hover:scale-105' : 'bg-gray-700 text-gray-500 cursor-not-allowed'}`}
          disabled={bike.isReserved}
        >
          {!bike.isReserved ? 'Rent Now' : 'Currently Rented'}
        </button>
      </div>
    </div>
  );
};

export default BikeCard;
