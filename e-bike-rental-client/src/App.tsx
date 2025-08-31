import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import NavBar from "./sections/NavBar";
import BikePage from "./pages/BikePage";
import BikeBookingPage from "./pages/BikeBookingPage";
import AboutUs from "./pages/AboutUs";
import Footer from "./sections/Footer";
import { AuthPopupProvider } from "./utils/AuthPopupContext";
import { SignInPopupWrapper, SignUpPopupWrapper } from "./utils/SignInPopupWrapper";
import FloatingRideIcon from "./components/FloatingRideIcon";
import ImageTest from "./pages/ImageTest";
import { AuthProvider } from "./utils/AuthContext";
import Unauthorized from "./pages/Unauthorized";
import ProtectedRoute from "./components/ProtectedRoute";
import RewardTypeAdmin from "./pages/Admin/RewardTypeAdmin";
import BikeAdmin from "./pages/Admin/BikeAdmin";
import StationAdmin from "./pages/Admin/StationAdmin";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentFailed from "./pages/PaymentFailed";
import { PriceProvider } from "./utils/PriceContext";

export default function App() {

  return (
    <div className="min-h-screen h-full bg-background text-white font-ubuntu">
      <AuthProvider>
        <AuthPopupProvider>
          <PriceProvider>
            <div className="sticky top-0 z-50">
              <NavBar />
            </div>
            <SignInPopupWrapper />
            <SignUpPopupWrapper />
            <FloatingRideIcon />
            <div className="container mx-auto flex items-center justify-between overflow-hidden h-full" style={{minHeight: "calc(100vh - 64px)"}}>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/bikes/:locationId" element={<BikePage />} />
                <Route path="/rent/:bikeId" element={<BikeBookingPage />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/image-test" element={<ImageTest />} />
                <Route
                    path="/rewards-admin"
                    element={
                      <ProtectedRoute allowedRoles={["admin"]}>
                        <RewardTypeAdmin/>
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/stations-admin"
                    element={
                      <ProtectedRoute allowedRoles={["admin"]}>
                        <StationAdmin/>
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/bikes-admin"
                    element={
                      <ProtectedRoute allowedRoles={["admin"]}>
                        <BikeAdmin/>
                      </ProtectedRoute>
                    }
                  />
                  <Route path="/payment-success" element={<PaymentSuccess />} />
                  <Route path="/payment-failed" element={<PaymentFailed />} />
                  <Route path='/unauthorized' element = {<Unauthorized/>}/>
              </Routes>
            </div>
            <div>
              <Footer/>
            </div>
          </PriceProvider>
        </AuthPopupProvider>
      </AuthProvider>
    </div>
  );
}
