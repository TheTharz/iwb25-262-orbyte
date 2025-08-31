import { SERVICES } from "../../constants/services";
import { storageManagement } from "../../utils/storageManagement";
import axiosInstance from "./axiosInstance";
import type { ReviewData } from "../../types/reviewTypes";

const getAuthToken = (): string => storageManagement.get<string>("AUTHTOKEN") || "";

const authHeader = () => ({
    headers: { "Authorization": `Bearer ${getAuthToken()}` }
});


export const reviewAPI = {
    getReviews: (bikeId: string, signal?: AbortSignal) => axiosInstance.get(`${SERVICES.REVIEW.url}/review-by-bike/${bikeId}`, {
        ...authHeader(),
        signal
    }),
    // getReview: (reviewId: string) => axiosInstance.get(`${SERVICES.REVIEW.url}/review/${reviewId}`),
    
    createReview: (data: ReviewData) =>
    axiosInstance.post(
        `${SERVICES.REVIEW.url}/post-review`,
        data,             
        authHeader()
    ),

    // updateReview: (reviewId: string, data: ReviewData) => axiosInstance.put(`${SERVICES.REVIEW.url}/update-review/${reviewId}`, data),
    deleteReview: (reviewId: string) => axiosInstance.delete(`${SERVICES.REVIEW.url}/delete-review/${reviewId}`),
};