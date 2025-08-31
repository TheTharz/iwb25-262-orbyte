import axios from "axios";

const axiosInstance = axios.create({
  headers: { "Content-Type": "application/json" },
  timeout: 30000,
});

axiosInstance.interceptors.request.use((config) => {
  if (config.url?.includes("/payment") && config.method === "post") {
    if (config.data && typeof config.data === "object") {
      config.data = { ...config.data, timestamp: Date.now() };
    }
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 402) {
      throw new Error("Payment required");
    }
    if (error.response?.status === 409) {
      throw new Error("Payment already processed");
    }
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    throw error;
  }
);

export default axiosInstance;
