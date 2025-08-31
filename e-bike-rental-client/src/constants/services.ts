const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export const SERVICES = {
  AUTH: {
    name: "auth-service",
    url: `${API_BASE_URL}/auth-api/auth`
  },
  USER: {
    name: "user-service",
    url: `${API_BASE_URL}/user-api/user-service`
  },
  BIKE: {
    name: "bike-service", 
    url: `${API_BASE_URL}/bike-api/bike-service`
  },
  RIDE: {
    name: "ride-service",
    url: `${API_BASE_URL}/ride-api/ride-service`
  },
  REWARD: {
    name: "reward-service",
    url: `${API_BASE_URL}/reward-api`
  },
  PAYMENT: {
    name: "payment-service",
    url: `${API_BASE_URL}/payment-api/payment-service`
  },
  REVIEW:{
    name: "review-service",
    url: `${API_BASE_URL}/review-api/review-service`
  },
  NOTIFICATION:{
    name: "notification-service",
    url: `${API_BASE_URL}/notification-api/notification-service`
  }
};