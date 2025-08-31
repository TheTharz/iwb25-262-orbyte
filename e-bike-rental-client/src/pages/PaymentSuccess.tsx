import { motion } from "framer-motion";
import { CheckCircle2, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { reviewAPI } from "../api/services/reviewApi";
import { storageManagement } from "../utils/storageManagement";

export default function PaymentSuccess() {
  const navigate = useNavigate();

  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    if (!rating || !message.trim()) return;

    setLoading(true);
    try {
      await reviewAPI.createReview({
        message: message,
        rating: Number(rating),
        userId: "anonymous",
        bikeId: storageManagement.get("BIKE") || "",
        rideId: storageManagement.get("RIDE") || "",
      });

      setSubmitted(true);

      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      console.error("Error submitting review:", err);
      alert("Failed to submit review. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center p-6 w-full mt-8 xl:mt-20">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-2xl shadow-2xl px-10 py-8 max-w-md w-full text-center"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex justify-center"
        >
          <CheckCircle2 className="w-10 h-10 text-emerald-500" />
        </motion.div>

        <h1 className="mt-6 text-3xl font-bold text-gray-800">
          Payment Successful!
        </h1>
        <p className="mt-2 text-gray-600">
          Thank you for your payment. Your e-bike is now reserved and ready for your ride 🚴
        </p>

        {/* Review Section */}
        {!submitted ? (
          <div className="mt-8 text-left">
            <h2 className="text-xl font-semibold text-gray-700 mb-3">Leave a Review</h2>

            {/* Rating Stars */}
            <div className="flex items-center gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(0)}
                  className={`w-8 h-8 cursor-pointer transition-colors ${
                    star <= (hover || rating)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>

            {/* Message box */}
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your experience with this bike..."
              className="w-full h-24 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:outline-none p-3 text-gray-700"
            />

            {/* Submit button */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="mt-4 w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl shadow-md py-3 font-semibold disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit Review"}
            </button>
            <button
              onClick={()=>navigate('/')}
              disabled={loading}
              className="mt-4 w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl shadow-md py-3 font-semibold disabled:opacity-50"
            >
              {loading ? "Home.." : "Home"}
            </button>
          </div>
        ) : (
          <p className="mt-6 text-emerald-600 font-medium text-lg">
            ✅ Done! Redirecting to home...
          </p>
        )}
      </motion.div>
    </div>
  );
}
