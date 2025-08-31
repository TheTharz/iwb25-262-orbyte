import ballerina/http;
import ballerina/log;
import review_service.repository;
import ballerina/sql;
import ballerina/persist;
import ballerina/uuid;
import ballerina/time;

configurable string pub_key = ?;

final repository:Client sClient = check new();

# A service representing a network-accessible API
# bound to port `9090`.

// @http:ServiceConfig{
//      auth: [
//         {
//             jwtValidatorConfig: {
//                 issuer: "Orbyte",
//                 audience: "vEwzbcasJVQm1jVYHUHCjhxZ4tYa",
//                 signatureConfig: {
//                     certFile: pub_key
//                 },
//                 scopeKey: "scp"
//             },
//             scopes: ["user"]
//         }
//     ]
// }
@http:ServiceConfig {
    cors: {
        allowOrigins: ["*"],
        allowMethods: ["POST", "PUT", "GET", "POST", "OPTIONS"],
        allowHeaders: ["Content-Type", "Access-Control-Allow-Origin", "X-Service-Name"]
    },
    auth: [
        {
            jwtValidatorConfig: {
                issuer: "Orbyte",
                audience: "vEwzbcasJVQm1jVYHUHCjhxZ4tYa",
                signatureConfig: {
                    certFile: pub_key
                },
                scopeKey: "scp"
            },
            scopes: "user"
        }
    ]
}
service /review\-service on new http:Listener(8090) {

    resource function get review\-by\-bike/[string bikeId]() returns Response|persist:Error {
        log:printInfo("Received request: GET /review-by-bike/" + bikeId);

        sql:ParameterizedQuery whereClause = `"bikeId" = ${bikeId}`;
        sql:ParameterizedQuery orderByClause = `"createdAt" `;

        stream<repository:ReviewOptionalized, persist:Error?> reviews = sClient->/reviews(
            <repository:ReviewTargetType>repository:Review,
            whereClause,
            orderByClause);

        repository:ReviewOptionalized[] reviewList = [];

        check reviews.forEach(function (repository:ReviewOptionalized review) {
            reviewList.push(review);
        });

        return {
            status: http:STATUS_ACCEPTED,
            message: "Reviews retrieved successfully",
            data: reviewList
        };
    }

    resource function post post\-review(@http:Payload ReviewInsertRequest payload) returns Response|error {
        log:printInfo("Received request: POST /post-review");

        string reviewId = uuid:createType1AsString();
        time:Civil currentTime = time:utcToCivil(time:utcNow());
        
        repository:ReviewInsert review = {
            reviewId: reviewId,
            message: payload.message,
            rating: payload.rating,
            userId: payload.userId,
            bikeId: payload.bikeId,
            rideId: payload.rideId,
            createdAt: currentTime,
            updatedAt: currentTime
        };

        string[] insertedId = check sClient->/reviews.post([review]);

        return {
            status: http:STATUS_CREATED,
            message: "Review created successfully",
            data: insertedId
        };
    }

    resource function delete delete\-review/[string reviewId]() returns Response|error {
        log:printInfo("Received request: DELETE /delete-review/" + reviewId);

        string loggeInUserId = "user-001";
        //only allow if logged in users reviews
        repository:Review reviewOptional = check sClient->/reviews/[reviewId];

        if reviewOptional is repository:Review {
            string userId = reviewOptional.userId;
            if userId != loggeInUserId {
                return {
                    status: http:STATUS_FORBIDDEN,
                    message: "You are not authorized to delete this review"
                };
            }
        }

        repository:Review deletedId = check sClient->/reviews/[reviewId].delete();
        
        return {
            status: http:STATUS_OK,
            message: "Review deleted successfully",
            data: deletedId
        };
    }
}
