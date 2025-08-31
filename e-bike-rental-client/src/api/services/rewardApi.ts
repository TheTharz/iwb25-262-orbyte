import { SERVICES } from "../../constants/services";
import { storageManagement } from "../../utils/storageManagement";
import axiosInstance from "./axiosInstance";

const getAuthToken = (): string => storageManagement.get<string>("AUTHTOKEN") || "";
const authHeader = () => ({
  headers: { 
    "Authorization": `Bearer ${getAuthToken()}`,
    "X-Service-Name": SERVICES.REWARD.name
  }
});

export const rewardApi = {
  getReward: (bikeId: string) =>
    axiosInstance.get(`${SERVICES.REWARD.url}/bike/${bikeId}`, authHeader()),

  createRewardType: (data: any) =>
    axiosInstance.post(`${SERVICES.REWARD.url}/rewardTypes`, data, authHeader()),

  getRewardTypes: () =>
    axiosInstance.get(`${SERVICES.REWARD.url}/rewardTypes`, authHeader()),

  getRewardTypeById: (id: string) =>
    axiosInstance.get(`${SERVICES.REWARD.url}/rewardTypes/${id}`, authHeader()),

  updateRewardType: (id: string, data: any) =>
    axiosInstance.put(`${SERVICES.REWARD.url}/rewardTypes/${id}`, data, authHeader()),

  deleteRewardType: (id: string) =>
    axiosInstance.delete(`${SERVICES.REWARD.url}/rewardTypes/${id}`, authHeader()),
};
