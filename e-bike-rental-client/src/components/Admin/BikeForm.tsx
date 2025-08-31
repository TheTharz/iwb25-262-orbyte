import React, { useState, useEffect } from "react";
import { Upload, X, Loader } from "lucide-react";
import type { Bike, BikeCreate, BikeUpdate, Station } from "../../types/adminBikeTypes";
import { uploadImage } from "../../utils/functions";

interface BikeFormProps {
  bike: Bike | null;
  stations: Station[];
  onSave: (bike: BikeCreate | BikeUpdate) => void;
  onCancel: () => void;
}

const BikeForm: React.FC<BikeFormProps> = ({ bike, stations, onSave, onCancel }) => {
  const [formData, setFormData] = useState<BikeCreate>({
    modelName: "",
    brand: "",
    maxSpeed: 0,
    rangeKm: 0,
    weightKg: 0,
    imageUrl: "",
    description: "",
    batteryLevel: 100,
    stationId: ""
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (bike) {
      setFormData({
        modelName: bike.modelName,
        brand: bike.brand,
        maxSpeed: bike.maxSpeed,
        rangeKm: bike.rangeKm,
        weightKg: bike.weightKg,
        imageUrl: bike.imageUrl,
        description: bike.description,
        batteryLevel: bike.batteryLevel,
        stationId: bike.stationId
      });
      setImagePreview(bike.imageUrl);
    }
  }, [bike]);

  const handleInputChange = (field: keyof BikeCreate, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview("");
    setFormData(prev => ({ ...prev, imageUrl: "" }));
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = formData.imageUrl;

      // Upload image if a new file is selected
      if (imageFile) {
        setUploading(true);
        const uploadResult = await uploadImage(imageFile);
        imageUrl = uploadResult.url;
        setUploading(false);
      }

      const submitData = { ...formData, imageUrl };
      onSave(submitData);
    } catch (error) {
      console.error("Error submitting form:", error);
      setUploading(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-xl font-bold text-white mb-6">
            {bike ? "Edit Bike" : "Add New Bike"}
          </h2>
          
          <div className="space-y-4">
            {/* Image Upload Section */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">Bike Image</label>
              
              {imagePreview ? (
                <div className="relative">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="w-full h-48 object-cover rounded-lg border border-slate-600"
                  />
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center">
                  <Upload size={48} className="mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-400 mb-4">Click to upload bike image</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="hidden"
                    id="imageUpload"
                  />
                  <label
                    htmlFor="imageUpload"
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-lg cursor-pointer hover:from-cyan-600 hover:to-blue-600 transition-all"
                  >
                    Select Image
                  </label>
                </div>
              )}
            </div>

            {/* Basic Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Model Name *</label>
                <input
                  type="text"
                  value={formData.modelName}
                  onChange={(e) => handleInputChange("modelName", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  required
                  placeholder="e.g., City Cruiser Pro"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Brand *</label>
                <input
                  type="text"
                  value={formData.brand}
                  onChange={(e) => handleInputChange("brand", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  required
                  placeholder="e.g., E-Bike Co"
                />
              </div>
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Max Speed (km/h) *</label>
                <input
                  type="number"
                  value={formData.maxSpeed}
                  onChange={(e) => handleInputChange("maxSpeed", Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  required
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Range (km) *</label>
                <input
                  type="number"
                  value={formData.rangeKm}
                  onChange={(e) => handleInputChange("rangeKm", Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  required
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Weight (kg) *</label>
                <input
                  type="number"
                  value={formData.weightKg}
                  onChange={(e) => handleInputChange("weightKg", Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  required
                  min="0"
                />
              </div>
            </div>

            {/* Battery & Station */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Battery Level (%)</label>
                <input
                  type="number"
                  value={formData.batteryLevel}
                  onChange={(e) => handleInputChange("batteryLevel", Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  min="0"
                  max="100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Station *</label>
                <select
                  value={formData.stationId}
                  onChange={(e) => handleInputChange("stationId", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a station</option>
                  {stations.map(station => (
                    <option key={station.stationId} value={station.stationId}>
                      {station.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none"
                rows={3}
                placeholder="Enter bike description..."
              />
            </div>

            {/* Form Actions */}
            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-700">
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 text-slate-400 border border-slate-600 rounded-lg hover:bg-slate-700 transition-colors"
                disabled={loading || uploading}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading || uploading || !formData.modelName || !formData.brand || !formData.stationId}
                className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {(loading || uploading) && <Loader size={16} className="animate-spin" />}
                <span>
                  {uploading ? "Uploading..." : loading ? "Saving..." : bike ? "Update" : "Create"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BikeForm;