import { motion } from "framer-motion";
import { XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PaymentFailed() {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br p-6 w-full">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-2xl shadow-2xl p-10 max-w-md text-center"
      >
        <motion.div
          initial={{ rotate: 90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex justify-center"
        >
          <XCircle className="w-20 h-20 text-red-500" />
        </motion.div>

        <h1 className="mt-6 text-3xl font-bold text-gray-800">
          Payment Failed
        </h1>
        <p className="mt-2 text-gray-600">
          Oops! Something went wrong with your payment. Please try again or use another payment method.
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-8 w-full bg-red-500 hover:bg-red-600 text-white rounded-xl shadow-lg h-10"
        >
          Return Home
        </button>
      </motion.div>
    </div>
  );
}
