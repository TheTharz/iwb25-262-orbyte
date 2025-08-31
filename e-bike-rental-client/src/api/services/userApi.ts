import { SERVICES } from "../../constants/services";
import axiosInstance from "./axiosInstance";

export interface UserCreatePayload {
  fullName: string;
  email: string;
  phoneNumber: string;
  userAddress: string;
  profilePicture: string;
}

export interface UserUpdatePayload {
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  userAddress?: string;
  profilePicture?: string;
}

export interface User {
  userId: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  userAddress: string;
  profilePicture: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T = any> {
  message: string;
  data: T;
}

export const userApi = {
  createUser: (data: UserCreatePayload) =>
    axiosInstance.post<ApiResponse<{ id: string }>>(
      `${SERVICES.USER.url}/create-user`,
      data
    ),

  getUser: (userId: string, token: string) =>
    axiosInstance.get<ApiResponse<User>>(
      `${SERVICES.USER.url}/${userId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    ),

  getMyUser: (token: string) =>
    axiosInstance.get<ApiResponse<User>>(
      `${SERVICES.USER.url}/my`,
      { headers: { Authorization: `Bearer ${token}` } }
    ),

  updateUser: (userId: string, data: UserUpdatePayload, token: string) =>
    axiosInstance.put<ApiResponse<{ id: string }>>(
      `${SERVICES.USER.url}/update-user/${userId}`,
      data,
      { headers: { Authorization: `Bearer ${token}` } }
    ),

  deleteUser: (userId: string, token: string) =>
    axiosInstance.delete<ApiResponse<{ id: string }>>(
      `${SERVICES.USER.url}/delete-user/${userId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    ),
};
