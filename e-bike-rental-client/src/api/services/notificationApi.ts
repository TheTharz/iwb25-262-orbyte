import { SERVICES } from "../../constants/services";
import { storageManagement } from "../../utils/storageManagement";
import axiosInstance from "./axiosInstance";

const getAuthToken = (): string => storageManagement.get<string>("AUTHTOKEN") || "";

const authHeader = () => ({
    headers: { Authorization: `Bearer ${getAuthToken()}` }
});

export const notificationAPI = {
    // Get a single notification by ID
    getNotification: (id: string, signal?: AbortSignal) =>
        axiosInstance.get(`${SERVICES.NOTIFICATION.url}/notifications/${id}`, {
            ...authHeader(),
            signal,
        }),

    // Mark a notification as read
    markAsRead: (id: string, signal?: AbortSignal) =>
        axiosInstance.put(
            `${SERVICES.NOTIFICATION.url}/notifications/read/${id}`,
            {},
            {
                ...authHeader(),
                signal,
            }
        ),
    // For a user
    getNotifications: (lim: number, offset: number, signal?: AbortSignal) =>
        axiosInstance.get(
            `${SERVICES.NOTIFICATION.url}/notifications?lim=${lim}&offset=${offset}`,
            {
                ...authHeader(),
                signal,
            }
        ),
};
