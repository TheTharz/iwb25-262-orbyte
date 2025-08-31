import { useEffect } from "react";
import LandingLeftSection from "../sections/LandingLeftSection";
import LandingRightSection from "../sections/LandingRightSection";
import { useLoader } from "../utils/useLoader";
import StationsSection from "../sections/StationSection";
import TestimonialSection from "../sections/TestimonialSection";
import { storageManagement } from "../utils/storageManagement";
import { rideAPI } from "../api/services/rideApi";

const LandingPage = () => {
  const { showLoader, hideLoader } = useLoader();

  useEffect(() => {
    showLoader();
    const timer = setTimeout(() => {
      hideLoader();
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const loadActiveRide = async () => {
      try {
        const response = await rideAPI.getActiveRide(storageManagement.get("AUTHTOKEN") || "");
        const rides = response.data;

        if (rides && Array.isArray(rides) && rides.length === 1) {
          storageManagement.set("RIDE", JSON.stringify(rides[0]));
        } else {
          storageManagement.delete("RIDE");
        }
      } catch (error: any) {
        if (error.response?.status === 404 || error.response?.status === 400) {
          storageManagement.delete("RIDE");
        } else {
          console.error("Error fetching active ride:", error);
          storageManagement.delete("RIDE");
        }
      }
    };

    loadActiveRide();
  }, []);

  return (
    <div className="h-full px-4 bg-background relative w-full">
      <div className="min-h-screen flex flex-col 2xl:flex-row items-center justify-center px-4 bg-background relative w-full">
        <LandingLeftSection />
        <LandingRightSection />
      </div>
      <div className="relative">
        <StationsSection />
      </div>
      <div className="relative">
        <TestimonialSection />
      </div>
    </div>
  );
};

export default LandingPage;
