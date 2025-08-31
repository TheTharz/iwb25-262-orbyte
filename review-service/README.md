# Review Service

[![CI](https://github.com/Team-OrByte/review-service/actions/workflows/automation.yaml/badge.svg)](https://github.com/Team-OrByte/review-service/actions/workflows/automation.yaml)
[![Docker Image](https://img.shields.io/badge/docker-thetharz%2Forbyte__review__service-blue)](https://hub.docker.com/r/thetharz/orbyte_review_service)

A Ballerina microservice for managing bike rental reviews with JWT authentication, PostgreSQL persistence, and RESTful API endpoints. This service enables users to create, retrieve, and delete reviews for bike rentals in a bike-sharing platform.


## How Ballerina is Used

This project leverages Ballerina's cloud-native features for building a robust microservice:

- **HTTP Service**: RESTful API endpoints with CORS support and JWT authentication
- **Data Persistence**: Ballerina Persist framework for PostgreSQL database operations
- **Configuration Management**: Configurable database connections and JWT validation
- **Observability**: Built-in logging and metrics collection
- **Containerization**: Docker support with multi-stage builds

## Configuration Example

Create a `Config.toml` file with the following structure:

```toml
# JWT Public Key for authentication
pub_key = "./public.crt"

# Database configuration
[review_service.repository]
host = "localhost"  # or "review-service-db" for Docker
port = 5432
user = "review_service_user"
password = "your_password_here"
database = "review_db"
```

## API Endpoints

### GET /review-service/review-by-bike/{bikeId}

Retrieves all reviews for a specific bike.

**Method**: `GET`
**Path**: `/review-service/review-by-bike/{bikeId}`
**Authentication**: JWT required

**Response**:

```json
{
  "status": 202,
  "message": "Reviews retrieved successfully",
  "data": [
    {
      "reviewId": "550e8400-e29b-41d4-a716-446655440000",
      "message": "Great bike, smooth ride!",
      "rating": 4.5,
      "userId": "user-001",
      "bikeId": "bike-001",
      "rideId": "ride-001",
      "createdAt": "2024-08-31T10:30:00Z",
      "updatedAt": "2024-08-31T10:30:00Z"
    }
  ]
}
```

### POST /review-service/post-review

Creates a new review for a bike.

**Method**: `POST`
**Path**: `/review-service/post-review`
**Authentication**: JWT required

**Request Body**:

```json
{
  "message": "Excellent bike condition!",
  "rating": 4.8,
  "userId": "user-123",
  "bikeId": "bike-456",
  "rideId": "ride-789"
}
```

**Response**:

```json
{
  "status": 201,
  "message": "Review created successfully",
  "data": ["550e8400-e29b-41d4-a716-446655440000"]
}
```

### DELETE /review-service/delete-review/{reviewId}

Deletes a review (only the review owner can delete their review).

**Method**: `DELETE`
**Path**: `/review-service/delete-review/{reviewId}`
**Authentication**: JWT required

**Response**:

```json
{
  "status": 200,
  "message": "Review deleted successfully",
  "data": {
    "reviewId": "550e8400-e29b-41d4-a716-446655440000",
    "message": "Great bike!",
    "rating": 4.5,
    "userId": "user-001",
    "bikeId": "bike-001",
    "rideId": "ride-001",
    "createdAt": "2024-08-31T10:30:00Z",
    "updatedAt": "2024-08-31T10:30:00Z"
  }
}
```

## License

This project license information is not specified. Please contact the repository maintainers for licensing details.
