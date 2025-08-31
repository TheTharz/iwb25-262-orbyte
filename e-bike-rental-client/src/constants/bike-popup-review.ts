import type { ReviewItem, ReviewsByBikeResponse } from "../types/reviewTypes";

export const sampleReview: ReviewItem = {
  reviewId: "01234567-89ab-cdef-0123-456789abcdef",
  message: "Great bike! Very smooth ride and well maintained.",
  rating: 4.5,
  userId: "user-001",
  bikeId: "bike-123",
  rideId: "ride-456",
  createdAt: {
    year: 2025,
    month: 8,
    day: 16,
    hour: 14,
    minute: 30,
    second: 0,
  },
  updatedAt: {
    year: 2025,
    month: 8,
    day: 16,
    hour: 14,
    minute: 30,
    second: 0,
  },
};

export const sampleResponse: ReviewsByBikeResponse = {
  status: 200,
  message: "Reviews fetched successfully",
  data: [sampleReview,sampleReview,sampleReview,sampleReview,sampleReview],
};

