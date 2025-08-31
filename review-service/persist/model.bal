import ballerina/persist as _;
import ballerinax/persist.sql;
import ballerina/time;

@sql:Name {value: "reviews"}
type Review record {|
    readonly string reviewId;
    string message;
    decimal rating;
    string userId;
    string bikeId;
    string rideId;
    time:Civil createdAt;
    time:Civil updatedAt;
|};