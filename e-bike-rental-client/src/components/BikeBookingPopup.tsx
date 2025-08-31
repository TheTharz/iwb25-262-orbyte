import React, { useCallback, useEffect, useState } from "react";
import { Zap, Battery, Clock, Gauge, Weight, X, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { rideAPI } from "../api/services/rideApi";
import type { Bike } from "./BikeCard";
import { storageManagement } from "../utils/storageManagement";
import { reviewAPI } from "../api/services/reviewApi";
import type {
  BackendDateTime,
  ReviewItem,
  ReviewsByBikeResponse,
} from "../types/reviewTypes";
import { useAlert } from "../utils/AlertContext";

interface BikeBookingPopupProps {
  bike: Bike;
  startLocation: string;
  onClose: () => void;
}

const BikeBookingPopup: React.FC<BikeBookingPopupProps> = ({
  bike,
  startLocation,
  onClose,
}) => {
  const [isReserving, setIsReserving] = useState(false);
  const navigate = useNavigate();
  const { showAlert } = useAlert();

  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [reviewsError, setReviewsError] = useState<string | null>(null);

  const loadReviews = useCallback(
    async (signal?: AbortSignal) => {
      setReviewsLoading(true);
      setReviewsError(null);
      try {
        const res = await reviewAPI.getReviews(bike.bikeId, signal);
        const payload = res.data as ReviewsByBikeResponse | ReviewItem[];
        const list: ReviewItem[] = Array.isArray(payload)
          ? payload
          : payload?.data ?? [];
        setReviews(list);
      } catch (err: any) {
        if (err?.name === "CanceledError") return;
        const msg =
          err?.response?.data?.message ||
          err?.response?.data ||
          err?.message ||
          "Failed to load reviews";
        setReviewsError(String(msg));
      } finally {
        setReviewsLoading(false);
      }
    },
    [bike.bikeId]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadReviews(controller.signal);
    return () => controller.abort();
  }, [loadReviews]);

  if (!bike) return null;

  const handleReserveClick = async () => {
    if (bike.isReserved) return;

    setIsReserving(true);
    try {
      const response = await rideAPI.reserveRide(
        bike.bikeId,
        startLocation,
        storageManagement.get("AUTHTOKEN") || ""
      );
      showAlert("success", "Bike reserved successfully!");
      storageManagement.set("BIKE",bike.bikeId);
      storageManagement.set("RIDE",response.data.rideId);
      navigate(`/rent/${bike.bikeId}?rideId=${response.data.rideId}`, {
        state: { bike },
      });
    } catch (error: any) {
      if (error.response) {
        const status = error.response.status;
        const errorMessage = error.response.data;

        if (errorMessage === "USER_NOT_CAPABLE") {
          showAlert("error", "You are not eligible to reserve a bike.");
        } else if (errorMessage === "BIKE_NOT_AVAILABLE") {
          showAlert(
            "error",
            "This bike is not available right now. Please try another one."
          );
        } else if (status === 401) {
          showAlert("error", "Unauthorized. Please log in again.");
        } else if (status === 403) {
          showAlert("error", "You don’t have permission to reserve this bike.");
        } else if (status === 404) {
          showAlert("error", "Bike not found. It might have been removed.");
        } else if (status === 409) {
          showAlert(
            "error",
            "Conflict: This bike was just reserved by someone else."
          );
        } else if (status === 500) {
          showAlert("error", "Server error. Please try again later.");
        } else {
          const message =
            typeof errorMessage === "string"
              ? errorMessage
              : "An unknown error occurred.";
          showAlert("error", `Failed to reserve the bike. ${message}`);
        }
      } else {
        showAlert(
          "error",
          "An unexpected error occurred. Please check your connection and try again."
        );
      }
    } finally {
      setIsReserving(false);
    }
  };

  const toDate = (dt: BackendDateTime) =>
    new Date(dt.year, dt.month - 1, dt.day, dt.hour, dt.minute, dt.second);

  const formatDate = (dt: BackendDateTime) =>
    toDate(dt).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  const avgRating =
    reviews.length > 0
      ? Math.round(
          (reviews.reduce((s, r) => s + (r.rating ?? 0), 0) / reviews.length) *
            10
        ) / 10
      : 0;

  const Stars: React.FC<{ value: number; size?: number }> = ({
    value,
    size = 20,
  }) => (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const fillPercentage = Math.min(Math.max(value - i, 0), 1) * 100;
        return (
          <div key={i} className="relative" style={{ width: size, height: size }}>
            <Star
              width={size}
              height={size}
              className="text-yellow-300 opacity-30 absolute top-0 left-0"
            />
            <Star
              width={size}
              height={size}
              className="text-yellow-300 absolute top-0 left-0"
              style={{ clipPath: `inset(0 ${100 - fillPercentage}% 0 0)` }}
            />
          </div>
        );
      })}
    </div>
  );

  const ReviewCard: React.FC<{ r: ReviewItem }> = ({ r }) => (
    <div className="rounded-xl border border-white/10 bg-slate-900/40 p-4">
      <div className="flex items-center justify-between mb-2">
        <Stars value={r.rating} />
        <span className="text-xs text-gray-400">{formatDate(r.createdAt)}</span>
      </div>
      <p className="text-gray-200 leading-relaxed">{r.message}</p>
      <div className="mt-3 text-xs text-gray-400">
        by <span className="font-medium text-gray-300">{r.userId}</span>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="relative w-full max-w-6xl bg-black rounded-3xl overflow-hidden border border-purple-500/20 shadow-xl max-h-[90vh] flex flex-col">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        <div className="flex flex-col lg:flex-row flex-1 overflow-y-auto">
          {/* Image section */}
          <div className="relative lg:w-1/2 w-full h-64 lg:h-auto">
            <button
              onClick={onClose}
              className="absolute top-4 left-4 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all lg:hidden border-black border-2"
            >
              <X className="w-6 h-6 text-white border-black font-bold" />
            </button>
            <img
              src={bike.imageUrl}
              alt={`${bike.brand} Bike`}
              className="w-full h-full object-cover"
            />
            <div
              className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs sm:text-sm font-bold ${
                bike.isReserved
                  ? "bg-red-500 text-white shadow-lg shadow-red-500/30"
                  : "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
              }`}
            >
              {bike.isReserved ? "Rented" : "Available"}
            </div>
          </div>

          {/* Info section */}
          <div className="flex-1 p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 overflow-y-auto">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
              {bike.brand} {bike.modelName}
            </h1>
            <p className="text-sm sm:text-base text-gray-400">
              #{bike.bikeId.split("-")[1]}
            </p>
            <p className="text-gray-300 text-sm sm:text-lg leading-relaxed">
              {bike.description}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="flex items-center gap-2 sm:gap-3 p-3 bg-slate-800/50 rounded-xl">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
                <div>
                  <p className="text-[10px] sm:text-xs text-gray-400">Price</p>
                  <p className="font-semibold text-emerald-400">$0.50/min</p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 p-3 bg-slate-800/50 rounded-xl">
                <Battery className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                <div>
                  <p className="text-[10px] sm:text-xs text-gray-400">
                    Battery Level
                  </p>
                  <p className="font-semibold text-white">
                    {bike.batteryLevel}%
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 p-3 bg-slate-800/50 rounded-xl">
                <Gauge className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                <div>
                  <p className="text-[10px] sm:text-xs text-gray-400">
                    Max Speed
                  </p>
                  <p className="font-semibold text-white">
                    {bike.maxSpeed} km/h
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 p-3 bg-slate-800/50 rounded-xl">
                <Weight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                <div>
                  <p className="text-[10px] sm:text-xs text-gray-400">Weight</p>
                  <p className="font-semibold text-white">{bike.weightKg} kg</p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 p-3 bg-slate-800/50 rounded-xl">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400" />
                <div>
                  <p className="text-[10px] sm:text-xs text-gray-400">Range</p>
                  <p className="font-semibold text-white">{bike.rangeKm} km</p>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="mt-4 sm:mt-6">
              <div className="mb-3 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-white">
                    Reviews
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-400">
                    {reviews.length > 0
                      ? `${reviews.length} review${
                          reviews.length > 1 ? "s" : ""
                        }`
                      : "No reviews yet"}
                  </p>
                </div>
                {reviews.length > 0 && (
                  <div className="flex items-center gap-2">
                    <Stars value={avgRating} size={16} />
                    <span className="text-xs sm:text-sm text-gray-300">
                      {avgRating.toFixed(1)}
                    </span>
                  </div>
                )}
              </div>

              <div className="max-h-40 sm:max-h-64 overflow-y-auto pr-1 space-y-2 sm:space-y-3">
                {reviewsLoading && (
                  <>
                    <div className="h-16 rounded-xl bg-slate-800/50 animate-pulse" />
                    <div className="h-16 rounded-xl bg-slate-800/50 animate-pulse" />
                  </>
                )}
                {!reviewsLoading && reviewsError && (
                  <div className="text-xs sm:text-sm text-red-400">
                    {reviewsError}
                  </div>
                )}
                {!reviewsLoading && !reviewsError && reviews.length === 0 && (
                  <div className="text-xs sm:text-sm text-gray-400">
                    Be the first to review this bike.
                  </div>
                )}
                {!reviewsLoading &&
                  !reviewsError &&
                  reviews.length > 0 &&
                  reviews.map((r) => <ReviewCard key={r.reviewId} r={r} />)}
              </div>
            </div>

            {/* Reserve button */}
            <button
              onClick={handleReserveClick}
              className={`w-full py-3 sm:py-4 px-6 rounded-2xl font-bold text-base sm:text-lg transition-all duration-300 transform ${
                !bike.isReserved
                  ? "bg-gradient-to-r from-cyan-500 to-teal-600 text-white hover:from-cyan-600 hover:to-teal-600 hover:scale-105"
                  : "bg-gray-700 text-gray-500 cursor-not-allowed"
              }`}
              disabled={bike.isReserved || isReserving}
            >
              {isReserving
                ? "Reserving..."
                : !bike.isReserved
                ? "Reserve Bike"
                : "Currently Not Available"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BikeBookingPopup;
