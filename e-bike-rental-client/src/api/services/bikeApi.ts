import { SERVICES } from "../../constants/services";
import { storageManagement } from "../../utils/storageManagement";
import axiosInstance from "./axiosInstance";

const getAuthToken = (): string => storageManagement.get<string>("AUTHTOKEN") || "";

const authHeader = () => ({
  headers: { "Authorization": `Bearer ${getAuthToken()}` }
});

export const bikeApi = {
  // Bike CRUD operations
  getBikes: () => axiosInstance.get(`${SERVICES.BIKE.url}/bikes`, authHeader()),
  getBike: (id: string) => axiosInstance.get(`${SERVICES.BIKE.url}/bike/${id}`, authHeader()),
  createBike: (data: object) => axiosInstance.post(`${SERVICES.BIKE.url}/create-bike`, data, authHeader()),
  updateBike: (id: string, data: object) => axiosInstance.put(`${SERVICES.BIKE.url}/update-bike/${id}`, data, authHeader()),
  deleteBike: (id: string) => axiosInstance.delete(`${SERVICES.BIKE.url}/delete-bike/${id}`, authHeader()),
  softDeleteBike: (id: string) => axiosInstance.put(`${SERVICES.BIKE.url}/soft-delete-bike/${id}`, {}, authHeader()),
  restoreBike: (id: string) => axiosInstance.put(`${SERVICES.BIKE.url}/restore-bike/${id}`, {}, authHeader()),
  reserveBike: (id: string) => axiosInstance.put(`${SERVICES.BIKE.url}/reserve-bike/${id}`, {}, authHeader()),
  releaseBike: (id: string) => axiosInstance.put(`${SERVICES.BIKE.url}/release-bike/${id}`, {}, authHeader()),

  // Bike filtering and pagination
  getActiveBikes: (pageSize = 50, pageOffset = 0) =>
    axiosInstance.get(`${SERVICES.BIKE.url}/active-bikes?pageSize=${pageSize}&pageOffset=${pageOffset}`, authHeader()),

  getUnreservedBikes: (pageSize = 50, pageOffset = 0) =>
    axiosInstance.get(`${SERVICES.BIKE.url}/unreserved-bikes?pageSize=${pageSize}&pageOffset=${pageOffset}`, authHeader()),

  getBikesByStation: (stationId: string, pageSize = 50, pageOffset = 0) =>
    axiosInstance.get(`${SERVICES.BIKE.url}/bikes-by-station/${stationId}?pageSize=${pageSize}&pageOffset=${pageOffset}`, authHeader()),

  updateBikeStation: (bikeId: string, stationId: string) =>
    axiosInstance.put(`${SERVICES.BIKE.url}/update-bike-station/${bikeId}?stationId=${stationId}`, {}, authHeader()),

  // Station operations
  getStations: () => axiosInstance.get(`${SERVICES.BIKE.url}/stations`, authHeader()),
  addStation: (data: object) => axiosInstance.post(`${SERVICES.BIKE.url}/add-station`, data, authHeader()),
  getNearbyStations: (latitude: string, longitude: string, radius: number) =>
    axiosInstance.get(`${SERVICES.BIKE.url}/nearby-stations?latitude=${latitude}&longitude=${longitude}&radius=${radius}`, authHeader()),
};
