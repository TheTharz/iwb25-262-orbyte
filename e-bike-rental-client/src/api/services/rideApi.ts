import { SERVICES } from "../../constants/services";
import axiosInstance from "./axiosInstance";

export const rideAPI = {
  reserveRide: (bikeId: string, startLocation: string, token: string) =>
    axiosInstance.post(
      `${SERVICES.RIDE.url}/reserveRide`,
      null, 
      {
        params: { bikeId, startLocation }, 
        headers: { "X-Service-Name": SERVICES.RIDE.name, Authorization: `Bearer ${token}` },
      }
    ),

  startRide: (rideId: string, token: string) =>
    axiosInstance.post(
      `${SERVICES.RIDE.url}/rides/${rideId}/startRide`,
      null,
      {
        headers: { "X-Service-Name": SERVICES.RIDE.name, Authorization: `Bearer ${token}` },
      }
    ),

  cancelRide: (rideId: string, token: string) =>
    axiosInstance.post(`${SERVICES.RIDE.url}/rides/${rideId}/cancel`, null, {
      headers: { "X-Service-Name": SERVICES.RIDE.name, Authorization: `Bearer ${token}` },
    }),

  endRide: (rideId: string, payload: { end_location: string; distance: number; claimReward: boolean }, token: string) =>
    axiosInstance.post(`${SERVICES.RIDE.url}/rides/${rideId}/end`, payload, {
      headers: { "X-Service-Name": SERVICES.RIDE.name, Authorization: `Bearer ${token}` },
    }),

  getActiveRide: (token: string) =>
    axiosInstance.get(`${SERVICES.RIDE.url}/getActiveRide`, {
      headers: { "X-Service-Name": SERVICES.RIDE.name, Authorization: `Bearer ${token}` },
    }),
};
