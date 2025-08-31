// AUTO-GENERATED FILE. DO NOT MODIFY.

// This file is an auto-generated file by Ballerina persistence layer for model.
// It should not be modified by hand.

import ballerina/time;

public type Review record {|
    readonly string reviewId;
    string message;
    decimal rating;
    string userId;
    string bikeId;
    string rideId;
    time:Civil createdAt;
    time:Civil updatedAt;
|};

public type ReviewOptionalized record {|
    string reviewId?;
    string message?;
    decimal rating?;
    string userId?;
    string bikeId?;
    string rideId?;
    time:Civil createdAt?;
    time:Civil updatedAt?;
|};

public type ReviewTargetType typedesc<ReviewOptionalized>;

public type ReviewInsert Review;

public type ReviewUpdate record {|
    string message?;
    decimal rating?;
    string userId?;
    string bikeId?;
    string rideId?;
    time:Civil createdAt?;
    time:Civil updatedAt?;
|};

