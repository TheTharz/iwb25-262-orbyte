import React, { useState, useEffect } from "react";
import { MapPin, X, Loader } from "lucide-react";

type StationFormData = {
  name: string;
  address: string;
  latitude: string;   // must be string for API
  longitude: string;  // must be string for API
};

interface StationFormProps {
  station: StationFormData | null;
  onSave: (station: StationFormData) => void;
  onCancel: () => void;
}

const StationForm: React.FC<StationFormProps> = ({ station, onSave, onCancel }) => {
  const [formData, setFormData] = useState<StationFormData>({
    name: "",
    address: "",
    latitude: "0",
    longitude: "0"
  });
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);

  useEffect(() => {
    if (station) {
      setFormData(station);
    }
  }, [station]);

  const handleInputChange = (field: keyof StationFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      //alert("Geolocation not supported");
      return;
    }
    setLocationLoading(true);
    navigator.geolocation.getCurrentPosition(
      position => {
        setFormData(prev => ({
          ...prev,
          latitude: String(position.coords.latitude),
          longitude: String(position.coords.longitude),
        }));
        setLocationLoading(false);
      },
      () => {
        //alert("Unable to get location");
        setLocationLoading(false);
      }
    );
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload: StationFormData = {
        name: formData.name.trim(),
        address: formData.address.trim(),
        latitude: String(formData.latitude),
        longitude: String(formData.longitude),
      };
      onSave(payload);
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = () => {
    return formData.name.trim() !== "" &&
           formData.address.trim() !== "" &&
           formData.latitude !== "0" &&
           formData.longitude !== "0";
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
                <MapPin size={20} className="text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">
                {station ? "Edit Station" : "Add New Station"}
              </h2>
            </div>
            <button onClick={onCancel} className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Form fields */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Station Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={e => handleInputChange("name", e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., Central Park Station"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Address *</label>
              <textarea
                value={formData.address}
                onChange={e => handleInputChange("address", e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                rows={2}
                placeholder="Enter full address..."
                required
              />
            </div>

            <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-600">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-slate-300">Location Coordinates</h3>
                <button
                  type="button"
                  onClick={handleGetCurrentLocation}
                  disabled={locationLoading}
                  className="flex items-center space-x-2 px-3 py-1.5 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-lg hover:bg-purple-500/30 transition-colors disabled:opacity-50"
                >
                  {locationLoading && <Loader size={14} className="animate-spin" />}
                  <span className="text-sm">{locationLoading ? "Getting Location..." : "Use Current Location"}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Latitude *</label>
                  <input
                    type="number"
                    step="any"
                    value={formData.latitude}
                    onChange={e => handleInputChange("latitude", String(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="0.000000"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Longitude *</label>
                  <input
                    type="number"
                    step="any"
                    value={formData.longitude}
                    onChange={e => handleInputChange("longitude", String(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="0.000000"
                    required
                  />
                </div>
              </div>

              {formData.latitude !== "0" && formData.longitude !== "0" && (
                <p className="text-green-400 text-xs mt-2">
                  📍 Location: {formData.latitude}, {formData.longitude}
                </p>
              )}
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-700">
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 text-slate-400 border border-slate-600 rounded-lg hover:bg-slate-700 transition-colors"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading || !isFormValid()}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {loading && <Loader size={16} className="animate-spin" />}
                <span>{loading ? "Saving..." : station ? "Update Station" : "Create Station"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StationForm;
