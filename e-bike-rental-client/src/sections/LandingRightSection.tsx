import FeatureCard from "../components/FeatureCard";
import { features } from "../constants/features";
import { socialLinks } from "../constants/social";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import React from "react";

const LandingRightSection = () => {

  return (
    <div className="flex flex-col items-center justify-center text-white px-4 py-8 2xl:py-0 relative 2xl:absolute 2xl:right-0 w-fit">
      <h1 className="text-4xl sm:text-5xl 2xl:text-6xl font-bold mb-6 text-center 2xl:text-left">
        <span className="text-teal-400 text-6xl sm:text-8xl 2xl:text-9xl font-semibold">E.</span>Bike
      </h1>

      <div className="w-full max-w-xl p-4 overflow-hidden relative">
        <Swiper
          spaceBetween={4}
          slidesPerView={1.1}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 16 },
            1024: { slidesPerView: 2, spaceBetween: 20 },
          }}
          pagination={{ clickable: true, el: ".custom-pagination" }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          modules={[Pagination, Autoplay]}
          loop
        >
          {features.map((feature, index) => (
            <SwiperSlide key={index} className="overflow-visible">
              <FeatureCard 
                title={feature.title}
                description={feature.description}
                icon={React.createElement(feature.icon as React.ComponentType)}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="custom-pagination mt-6 flex justify-center text-light-blue"></div>
      </div>

      <p className="text-xs sm:text-sm text-gray-300 max-w-sm text-center mb-6 mt-4 2xl:text-left">
        Hire a bike anytime, anywhere in Birmingham. Experience convenience, safety, and rewards with every ride.
      </p>

      <a href="#stations" className="bg-gradient-to-r from-light-blue to-cyan-500 text-white px-5 sm:px-6 py-2 sm:py-3 rounded-full font-semibold hover:opacity-90 transition mb-10">
        Hire a Bike
      </a>

      <div className="flex items-center gap-4 sm:gap-6 mt-6 text-teal-400 text-2xl sm:text-xl">
        {socialLinks.map((social, index) => {
          const IconComponent = social.icon;
          return (
            <div className="cursor-pointer hover:text-white transition-colors" >
              <IconComponent 
                key={index}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LandingRightSection;