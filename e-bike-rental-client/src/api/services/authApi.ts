import { SERVICES } from "../../constants/services";
import axiosInstance from "./axiosInstance";

export const authApi = {
  login: (data: { email: string; password: string }) =>
    axiosInstance.post(`${SERVICES.AUTH.url}/login`, data, {
      headers: { "X-Service-Name": SERVICES.AUTH.name },
    }),

  createAccount: (data: {
    userId: string;
    email: string;
    passwordPlaintext: string;
    role: string;
  }) =>
    axiosInstance.post(`${SERVICES.AUTH.url}/createAccount`, data, {
      headers: { "X-Service-Name": SERVICES.AUTH.name },
    }),
};
