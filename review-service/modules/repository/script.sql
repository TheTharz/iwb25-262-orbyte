-- AUTO-GENERATED FILE.

-- This file is an auto-generated file by Ballerina persistence layer for model.
-- Please verify the generated scripts and execute them against the target DB server.

DROP TABLE IF EXISTS "reviews";

CREATE TABLE "reviews" (
	"reviewId" VARCHAR(191) NOT NULL,
	"message" VARCHAR(191) NOT NULL,
	"rating" DECIMAL(65,30) NOT NULL,
	"userId" VARCHAR(191) NOT NULL,
	"bikeId" VARCHAR(191) NOT NULL,
	"rideId" VARCHAR(191) NOT NULL,
	"createdAt" TIMESTAMP NOT NULL,
	"updatedAt" TIMESTAMP NOT NULL,
	PRIMARY KEY("reviewId")
);


