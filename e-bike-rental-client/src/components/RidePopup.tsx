import React, { useEffect, useState } from "react";

interface RidePopupProps {
  ride: any;
  onClose: () => void;
}

const RidePopup: React.FC<RidePopupProps> = ({ ride, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  return (
    <div className="relative">
      <div
        className={`
          absolute bottom-20 right-0 z-50 w-80 bg-white rounded-2xl shadow-2xl p-4
          transform transition-all duration-300 ease-out
          ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}
        `}
      >
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 transition-colors"
        >
          ✕
        </button>

        <h2 className="text-lg font-bold mb-2">Ongoing Ride</h2>

        <div className="space-y-1 text-sm">
          <p><strong>Bike:</strong> {ride.bikeId || "N/A"}</p>
          <p><strong>Start Location:</strong> {ride.startLocation || "N/A"}</p>
          <p><strong>Start Time:</strong> {ride.startTime || "N/A"}</p>
        </div>

        <div className="mt-2">
          <div className="w-full h-40 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
            Map goes here
          </div>
        </div>
      </div>
    </div>
  );
};

export default RidePopup;
