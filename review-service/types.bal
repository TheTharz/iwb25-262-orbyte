type Response record {
    int status;
    string message?;
    anydata data?;
};

type ReviewInsertRequest record {
    string message;
    decimal rating;
    string userId;
    string bikeId;
    string rideId;
};