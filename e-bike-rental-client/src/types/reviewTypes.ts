
type StarRating = number; // backend returns decimal e.g. 4.5

export interface BackendDateTime {
    year: number;
    month: number; // 1-12
    day: number;
    hour: number;
    minute: number;
    second: number;
}

export interface ReviewItem {
    reviewId: string;
    message: string;
    rating: StarRating;
    userId: string;
    bikeId: string;
    rideId: string;
    createdAt: BackendDateTime;
    updatedAt: BackendDateTime;
}

export interface ReviewsByBikeResponse {
    status: number;
    message: string;
    data: ReviewItem[];
}

export interface ReviewData {
    message: string,
    rating: number,
    userId: string,
    bikeId: string,
    rideId: string
}

// {
//   "message": "string", // Review message/comment
//   "rating": 4.5, // Rating (decimal value, typically 1.0 to 5.0)
//   "userId": "string", // ID of the user creating the review
//   "bikeId": "string", // ID of the bike being reviewed
//   "rideId": "string" // ID of the ride associated with this review
// }