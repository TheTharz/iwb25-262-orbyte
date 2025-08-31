import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import RentSection from "../sections/RentSection";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

const BikeBookingPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bike = (location.state as { bike?: any })?.bike || null;

  if (!bike) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4  w-full mx-auto">
        <div className="text-center max-w-sm rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Bike Not Found</h2>
          <p className="text-gray-600 mb-6">
            No bike details were provided. Please go back and try again.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 mx-auto px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full mx-auto">
      <header className="shadow-sm sticky top-0 z-10 mt-20">
      </header>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="bg-cyan-600 p-4">
            <h3 className="text-xl font-semibold text-white">Reserve Now</h3>
            <p className="text-blue-100 text-sm mt-1">Book instantly with flexible cancellation</p>
          </div>
          
          <div className="p-6 bg-black">
            <RentSection bike={bike} />
          </div>
        </motion.div>

      <div className="space-y-6 py-6">
        {/* Specifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-black rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Specifications</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-cyan-600 rounded-xl">
              <div className="text-sm text-white">Range</div>
              <div className="font-semibold text-white">{bike.range || "50-80 km"}</div>
            </div>
            <div className="text-center p-3 bg-cyan-600 rounded-xl">
              <div className="text-sm text-white">Max Speed</div>
              <div className="font-semibold text-white">{bike.maxSpeed || "25 km/h"}</div>
            </div>
            <div className="text-center p-3 bg-cyan-600 rounded-xl">
              <div className="text-sm text-white">Motor</div>
              <div className="font-semibold text-white">{bike.motor || "250W"}</div>
            </div>
            <div className="text-center p-3 bg-cyan-600 rounded-xl">
              <div className="text-sm text-white">Weight</div>
              <div className="font-semibold text-white">{bike.weight || "22 kg"}</div>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid sm:grid-cols-3 gap-4"
        >
          <div className="bg-black rounded-xl p-4 shadow-sm text-center">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-green-600 font-bold">✓</span>
            </div>
            <div className="text-sm font-medium text-white">Fully Insured</div>
          </div>
          
          <div className="bg-black rounded-xl p-4 shadow-sm text-center">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-blue-600 font-bold">⚡</span>
            </div>
            <div className="text-sm font-medium text-white">Fast Charging</div>
          </div>
          
          <div className="bg-black rounded-xl p-4 shadow-sm text-center">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-purple-600 font-bold">📍</span>
            </div>
            <div className="text-sm font-medium text-white">Multiple Locations</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BikeBookingPage;