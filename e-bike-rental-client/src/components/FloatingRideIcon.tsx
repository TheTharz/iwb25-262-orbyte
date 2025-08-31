import React, { useState, useEffect } from "react";
import { Bike } from "lucide-react";
import { storageManagement } from "../utils/storageManagement";
import { useNavigate } from "react-router-dom";
import { bikeApi } from "../api/services/bikeApi";
import { useAlert } from "../utils/AlertContext";

const FloatingRideIcon: React.FC = () => {
  const [ride, setRide] = useState<any>(null);
  const navigate = useNavigate();
  const {showAlert} = useAlert();

  const loadRideFromStorage = () => {
    const ongoingRide = storageManagement.get("RIDE");
    console.log(ongoingRide);
    if (ongoingRide) {
      try {
        setRide(JSON.parse(ongoingRide as string));
      } catch {
        setRide(null);
      }
    } else {
      setRide(null);
    }
  };

  useEffect(() => {
    loadRideFromStorage();

    const handleStorageChange = () => loadRideFromStorage();
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  if (!ride) return null;

  const handleClick = async () => {
    try {
      const response = await bikeApi.getBike(ride.bike_id);
      const bikeData = response.data;
  
      const redirectUrl = `/rent/${ride.bike_id}?rideId=${ride.ride_id}`;
  
      navigate(redirectUrl, { state: { bike: bikeData } });
    } catch (error: any) {
      if (error.response) {
        showAlert("error",`Failed to fetch bike: ${error.response.data}`);
      } else {
        showAlert("error","Failed to fetch bike. Please check your connection.");
      }
      console.error(error);
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        <button
          onClick={handleClick}
          className="bg-teal-400 text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform relative animate-bounce-slow"
          title="Ongoing Ride"
        >
          <Bike size={28} className="animate-bike-spin" />
        </button>
      </div>

      <style>
        {`
          @keyframes bike-spin {
            0% { transform: rotate(0deg) translateX(0) }
            50% { transform: rotate(10deg) translateX(2px) }
            100% { transform: rotate(0deg) translateX(0) }
          }
          .animate-bike-spin {
            animation: bike-spin 0.5s linear infinite;
          }
          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          .animate-bounce-slow {
            animation: bounce-slow 1s infinite;
          }
        `}
      </style>
    </>
  );
};

export default FloatingRideIcon;
