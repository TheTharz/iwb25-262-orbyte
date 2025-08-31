import React from "react";
import { 
  Edit3, 
  Trash2, 
  CheckCircle, 
  XCircle, 
  Battery, 
  Zap, 
  MapPin, 
  RotateCcw,
  Lock,
  Unlock
} from "lucide-react";
import type { Bike, Station } from "../../types/adminBikeTypes";

interface BikeTableProps {
  bikes: Bike[];
  stations: Station[];
  onEdit: (bike: Bike) => void;
  onDelete: (id: string) => void;
  onSoftDelete: (id: string) => void;
  onRestore: (id: string) => void;
  onReserve: (id: string) => void;
  onRelease: (id: string) => void;
}

const BikeTable: React.FC<BikeTableProps> = ({ 
  bikes, 
  stations, 
  onEdit, 
  onDelete, 
  onSoftDelete, 
  onRestore,
  onReserve,
  onRelease 
}) => {
  const getStationName = (stationId: string) => {
    const station = stations.find(s => s.stationId === stationId);
    return station ? station.name : "Unknown Station";
  };

  const getBatteryColor = (level: number) => {
    if (level >= 70) return "text-green-400";
    if (level >= 30) return "text-yellow-400";
    return "text-red-400";
  };
  
  return (
    <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-900/50">
            <tr>
              {[
                "Image",
                "Model",
                "Brand", 
                "Performance",
                "Battery",
                "Station",
                "Status",
                "Actions"
              ].map(header => (
                <th key={header} className="px-4 py-3 text-left text-sm font-semibold text-slate-300 border-b border-slate-700">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {bikes.map((bike) => (
              <tr key={bike.bikeId} className="hover:bg-slate-700/30 transition-colors">
                {/* Image */}
                <td className="px-4 py-3">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-700">
                    {bike.imageUrl ? (
                      <img 
                        src={bike.imageUrl} 
                        alt={bike.modelName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        🚴
                      </div>
                    )}
                  </div>
                </td>

                {/* Model & Brand */}
                <td className="px-4 py-3">
                  <div>
                    <p className="text-white font-medium">{bike.modelName}</p>
                    <p className="text-slate-400 text-xs">#{bike.bikeId.slice(-6)}</p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    {bike.brand}
                  </span>
                </td>

                {/* Performance Stats */}
                <td className="px-4 py-3">
                  <div className="space-y-1">
                    <div className="flex items-center text-xs text-slate-300">
                      <Zap size={12} className="mr-1" />
                      <span>{bike.maxSpeed} km/h</span>
                    </div>
                    <div className="flex items-center text-xs text-slate-300">
                      <span className="mr-1">📏</span>
                      <span>{bike.rangeKm} km</span>
                    </div>
                    <div className="flex items-center text-xs text-slate-300">
                      <span className="mr-1">⚖️</span>
                      <span>{bike.weightKg} kg</span>
                    </div>
                  </div>
                </td>

                {/* Battery */}
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-2">
                    <Battery size={16} className={getBatteryColor(bike.batteryLevel)} />
                    <span className={`text-sm font-medium ${getBatteryColor(bike.batteryLevel)}`}>
                      {bike.batteryLevel}%
                    </span>
                  </div>
                </td>

                {/* Station */}
                <td className="px-4 py-3">
                  <div className="flex items-center text-slate-300">
                    <MapPin size={12} className="mr-1" />
                    <span className="text-xs">{getStationName(bike.stationId)}</span>
                  </div>
                </td>

                {/* Status */}
                <td className="px-4 py-3">
                  <div className="space-y-1">
                    {/* Active Status */}
                    <div className="flex items-center">
                      {bike.isActive ? (
                        <CheckCircle size={12} className="text-green-400 mr-1" />
                      ) : (
                        <XCircle size={12} className="text-red-400 mr-1" />
                      )}
                      <span className={`text-xs font-medium ${bike.isActive ? 'text-green-400' : 'text-red-400'}`}>
                        {bike.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    
                    {/* Reserved Status */}
                    {bike.isReserved && (
                      <div className="flex items-center">
                        <Lock size={12} className="text-orange-400 mr-1" />
                        <span className="text-xs font-medium text-orange-400">Reserved</span>
                      </div>
                    )}

                    {/* Maintenance Status */}
                    {bike.isFlaggedForMaintenance && (
                      <div className="flex items-center">
                        <span className="text-xs font-medium text-yellow-400">🔧 Maintenance</span>
                      </div>
                    )}
                  </div>
                </td>

                {/* Actions */}
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-1">
                    {/* Edit */}
                    <button
                      onClick={() => onEdit(bike)}
                      className="p-1.5 text-slate-400 hover:text-cyan-400 hover:bg-cyan-400/10 rounded-lg transition-all"
                      title="Edit bike"
                    >
                      <Edit3 size={14} />
                    </button>

                    {/* Reserve/Release */}
                    {bike.isActive && (
                      <button
                        onClick={() => bike.isReserved ? onRelease(bike.bikeId) : onReserve(bike.bikeId)}
                        className={`p-1.5 rounded-lg transition-all ${
                          bike.isReserved 
                            ? 'text-slate-400 hover:text-orange-400 hover:bg-orange-400/10' 
                            : 'text-slate-400 hover:text-blue-400 hover:bg-blue-400/10'
                        }`}
                        title={bike.isReserved ? "Release bike" : "Reserve bike"}
                      >
                        {bike.isReserved ? <Unlock size={14} /> : <Lock size={14} />}
                      </button>
                    )}

                    {/* Restore/Soft Delete */}
                    {bike.isActive ? (
                      <button
                        onClick={() => onSoftDelete(bike.bikeId)}
                        className="p-1.5 text-slate-400 hover:text-yellow-400 hover:bg-yellow-400/10 rounded-lg transition-all"
                        title="Deactivate bike"
                      >
                        <XCircle size={14} />
                      </button>
                    ) : (
                      <button
                        onClick={() => onRestore(bike.bikeId)}
                        className="p-1.5 text-slate-400 hover:text-green-400 hover:bg-green-400/10 rounded-lg transition-all"
                        title="Restore bike"
                      >
                        <RotateCcw size={14} />
                      </button>
                    )}

                    {/* Delete */}
                    <button
                      onClick={() => onDelete(bike.bikeId)}
                      className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                      title="Delete bike permanently"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {bikes.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-slate-400">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <span className="text-6xl">🚴‍♂️</span>
                    <p className="text-lg font-medium">No bikes found</p>
                    <p className="text-sm">Click "Add Bike" to create your first bike</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BikeTable;