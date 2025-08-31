import React from "react";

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

interface StationTableProps {
  stations: Station[];
  onEdit: (station: Station) => void;
}

const StationTable: React.FC<StationTableProps> = ({ stations, onEdit }) => {
  return (
    <div className="overflow-x-auto bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl">
      <table className="min-w-full divide-y divide-slate-700">
        <thead>
          <tr className="text-left text-slate-300">
            <th className="px-6 py-3 text-sm font-medium">ID</th>
            <th className="px-6 py-3 text-sm font-medium">Name</th>
            <th className="px-6 py-3 text-sm font-medium">Address</th>
            <th className="px-6 py-3 text-sm font-medium">Latitude</th>
            <th className="px-6 py-3 text-sm font-medium">Longitude</th>
            <th className="px-6 py-3 text-sm font-medium">Available Bikes</th>
            <th className="px-6 py-3 text-sm font-medium">Active</th>
            <th className="px-6 py-3 text-sm font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700">
          {stations.map((station) => (
            <tr key={station.stationId} className="text-white hover:bg-slate-700/50">
              <td className="px-6 py-3 text-sm">{station.stationId}</td>
              <td className="px-6 py-3 text-sm">{station.name}</td>
              <td className="px-6 py-3 text-sm">{station.address}</td>
              <td className="px-6 py-3 text-sm">{station.latitude}</td>
              <td className="px-6 py-3 text-sm">{station.longitude}</td>
              <td className="px-6 py-3 text-sm">{station.availableBikes}</td>
              <td className="px-6 py-3 text-sm">{station.isActive ? "Yes" : "No"}</td>
              <td className="px-6 py-3 text-sm">
                <button
                  onClick={() => onEdit(station)}
                  className="px-3 py-1 bg-purple-500 rounded-lg hover:bg-purple-600 text-white"
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}

          {stations.length === 0 && (
            <tr>
              <td colSpan={9} className="text-center text-slate-400 py-4">
                No stations found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StationTable;
