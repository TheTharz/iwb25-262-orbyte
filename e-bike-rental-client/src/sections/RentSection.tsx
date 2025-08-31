import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import RideDemo from "./RideMap";
import axios from "axios";
import { rideAPI } from "../api/services/rideApi";
import { storageManagement } from "../utils/storageManagement";
import { userApi } from "../api/services/userApi";
import Redirecting from "../pages/RedirectingPage";
import { useAlert } from "../utils/AlertContext";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { usePrice } from "../utils/PriceContext";

interface RentSectionProps {
  bike: any;
}

const RentSection: React.FC<RentSectionProps> = ({ bike }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const rideId = queryParams.get("rideId");

  const [showConfirmStart, setShowConfirmStart] = useState(false);
  const [rideStarted, setRideStarted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [distance, setDistance] = useState(0);
  const [_duration, setDuration] = useState(0);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [startedResCame, setStartedResCame] = useState(false);
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null);
  const {showAlert} = useAlert();
  const { showPrice, closePrice } = usePrice();

  useEffect(()=>{
    showPrice(currentPrice);
  },[currentPrice]);

  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!rideId || !startedResCame) return;

    handlePaymentWebSocketListning();

    const delay = 2000;
    const timeout = setTimeout(() => {
    const ws = new WebSocket(
      `${import.meta.env.VITE_RIDE_WS_URL}?rideId=${rideId}&token=${storageManagement.get("AUTHTOKEN")}`
    );

      wsRef.current = ws;

      ws.onopen = () => console.log("[WebSocket] Connection opened");

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data?.current_price != null)
            setCurrentPrice(Number(data.current_price));
        } catch (err) {
          console.error("[WebSocket] Message parse error:", err);
        }
      };

      ws.onerror = (err) => console.error("[WebSocket] Error:", err);
      ws.onclose = () => console.log("[WebSocket] Connection closed");
    }, delay);

    return () => {
      clearTimeout(timeout);
      wsRef.current?.close();
    };
  }, [rideId, startedResCame]);

  const sendUpdate = (dur: number, dist: number) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(
        JSON.stringify({ duration_seconds: dur, distance_meters: dist })
      );
    }
  };

  const handleRideUpdate = (dist: number, dur: number) => {
    setDistance(dist);
    setDuration(dur);
    sendUpdate(dur, dist);
  };

  const handleConfirmStart = async () => {
    if (!rideId) return showAlert("error","Invalid ride ID!");
    setShowConfirmStart(false);
    setIsLoading(true);
    try {
      const res = await rideAPI.startRide(
        rideId,
        storageManagement.get("AUTHTOKEN") || ""
      );
      setRideStarted(true);
      showAlert("success",res.data.message || "Ride started successfully!");
      showPrice(currentPrice);
      if (res) setStartedResCame(true);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        showAlert("error",error.response?.data?.message || "Failed to start ride.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelRide = async () => {
    if (!rideId) return showAlert("error","Invalid ride ID!");
    setIsLoading(true);
    try {
      await rideAPI.cancelRide(
        rideId,
        storageManagement.get("AUTHTOKEN") || ""
      );
      navigate("/");
      closePrice();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        showAlert("error",error.response?.data?.message || "Failed to cancel ride.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handlePaymentWebSocketListning = async () => {
    try {
      const myuser = await userApi.getMyUser(
        storageManagement.get("AUTHTOKEN") || ""
      );

      if (!myuser?.data?.data?.userId) {
        console.error("User ID not found!");
        return;
      }

      const ws = new WebSocket(
        `${import.meta.env.VITE_PAYMENT_WS_URL}?userId=${myuser.data.data.userId}`
      );

      ws.onopen = () => {
        console.log("Connected to payment WebSocket");
        ws.send(
          JSON.stringify({ type: "INIT", userId: myuser.data.data.userId })
        );
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          console.log("Payment event:", data);
          if (data.paymentUrl) {
            setRedirectUrl(data.paymentUrl);
          }
        } catch (err) {
          console.error("Failed to parse message:", event.data, err);
        }
      };

      ws.onerror = (err) => console.error("WebSocket error:", err);
      ws.onclose = () => console.log("🔌 Disconnected from payment WebSocket");
    } catch (error) {
      console.error("Error in handlePayment:", error);
    }
  };

  const handleEndRide = async () => {
    if (!rideId) return showAlert("error","Invalid ride ID!");
    setIsLoading(true);
    try {
      await rideAPI.endRide(
        rideId,
        { end_location: "station-3", distance, claimReward: false },
        storageManagement.get("AUTHTOKEN") || ""
      );
      setRideStarted(false);
      closePrice();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        showAlert("error",error.response?.data?.message || "Failed to end ride.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const renderButtons = () => {
    if (!rideStarted) {
      return (
        <div className="flex flex-col gap-3">
          <button
            onClick={() => setShowConfirmStart(true)}
            disabled={isLoading}
            className="px-4 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-xl text-white font-semibold transition-all disabled:bg-gray-600"
          >
            {isLoading ? "Processing..." : "Start Ride"}
          </button>
          <button
            onClick={handleCancelRide}
            disabled={isLoading}
            className="px-4 py-3 bg-red-500 hover:bg-red-600 rounded-xl text-white font-semibold transition-all disabled:bg-gray-600"
          >
            {isLoading ? "Processing..." : "Cancel Ride"}
          </button>
        </div>
      );
    } else {
      return (
        <button
          onClick={handleEndRide}
          disabled={isLoading}
          className="px-4 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-xl text-white font-semibold transition-all disabled:bg-gray-600"
        >
          {isLoading ? "Processing..." : "End Ride"}
        </button>
      );
    }
  };

  const renderBikeDetails=()=>{
    return(
        <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >

              <div className="">
                <img
                  src={bike.imageUrl}
                  alt={`${bike.modelName}`}
                  className="w-full h-36 sm:h-42 object-contain rounded-xl"
                />
              </div>

              <div className="p-6 w-full">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      {bike.brand} {bike.modelName}
                    </h2>
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-xs text-gray-600">{bike.rating || "4.8"} rating</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-green-600">
                      LKR{bike.price || "250"}
                    </div>
                    <div className="text-xs text-gray-500">per day</div>
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed text-sm">
                  Experience premium e-bike technology with excellent range, 
                  comfortable riding, and eco-friendly performance perfect for city exploration.
                </p>
              </div>
      </motion.div>
    )
  }

  return (
    <>
      {redirectUrl ? (
        <Redirecting paymentUrl={redirectUrl} />
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-slate-900/50 rounded-2xl p-6">
            <div className="w-full h-[450px] lg:h-[500px] relative overflow-hidden z-0">
              <RideDemo
                isRideStarted={rideStarted}
                onRideUpdate={handleRideUpdate}
              />
            </div>

            <div className="flex flex-col justify-start space-y-4">
              <h3 className="text-2xl font-bold text-white">Ride Controls</h3>
              {rideStarted && (
                <p className="text-green-400 font-semibold">
                  💰 Current Price: Rs.{currentPrice.toFixed(2)}
                </p>
              )}
              {renderButtons()}
              {renderBikeDetails()}
            </div>
          </div>

          {showConfirmStart && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-slate-800 rounded-xl p-6 w-80 text-center space-y-4">
                <h4 className="text-xl font-bold text-white">
                  Confirm Start Ride
                </h4>
                <p className="text-gray-300">
                  Do you want to start riding {bike.id}?
                </p>
                <div className="flex justify-center gap-4 mt-2">
                  <button
                    onClick={handleConfirmStart}
                    className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-semibold"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => setShowConfirmStart(false)}
                    className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default RentSection;
