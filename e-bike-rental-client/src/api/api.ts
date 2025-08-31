import { authApi } from "./services/authApi";
import { bikeApi } from "./services/bikeApi";
import { notificationAPI } from "./services/notificationApi";
import { paymentApi } from "./services/paymentApi";
import { rewardApi } from "./services/rewardApi";
import { rideAPI } from "./services/rideApi";
import { userApi } from "./services/userApi";

export const api = {
  ...bikeApi,
  ...paymentApi,
  ...authApi,
  ...userApi,
  ...rideAPI,
  ...rewardApi,
  ...notificationAPI
};

export default api;
