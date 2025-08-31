import React from 'react';
import { developers } from '../constants/dev';
import DeveloperCard from '../components/DeveloperCard';
import aboutImage from "../../public/images/about.jpg";

const AboutUs: React.FC = () => {
  return (
    <div className="bg-gradient-to-b text-white min-h-screen w-full">

      <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row gap-16 items-center">
        <div className="flex-1 space-y-6">
          <h1 className="text-5xl font-extrabold tracking-tight">
            Revolutionizing Urban Travel with E-Bikes
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            Experience the freedom of electric mobility! Our e-bike rental service provides eco-friendly, 
            fast, and convenient transportation for city commuting, adventure rides, and weekend explorations. 
            Join the thousands who ride smarter, greener, and faster every day.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            Whether it’s for commuting to work, enjoying a weekend ride, or exploring the city, our e-bikes 
            are equipped with long-lasting batteries, smart features, and comfortable ergonomics. Safety, 
            style, and convenience are at the core of every ride.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
            <div className="p-6 bg-slate-800/50 border border-purple-500/20 rounded-2xl text-center">
              <h3 className="text-3xl font-bold text-cyan-400">500+</h3>
              <p className="text-gray-300">Bikes Available</p>
            </div>
            <div className="p-6 bg-slate-800/50 border border-purple-500/20 rounded-2xl text-center">
              <h3 className="text-3xl font-bold text-cyan-400">50+</h3>
              <p className="text-gray-300">Rental Stations</p>
            </div>
            <div className="p-6 bg-slate-800/50 border border-purple-500/20 rounded-2xl text-center">
              <h3 className="text-3xl font-bold text-cyan-400">10000+</h3>
              <p className="text-gray-300">Happy Riders</p>
            </div>
            <div className="p-6 bg-slate-800/50 border border-purple-500/20 rounded-2xl text-center">
              <h3 className="text-3xl font-bold text-cyan-400">99%</h3>
              <p className="text-gray-300">Uptime & Availability</p>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <img 
            src={aboutImage} 
            alt="E-Bike" 
            className="w-full h-full rounded-3xl object-cover shadow-xl border border-purple-500/20"
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-12">
        <h2 className="text-4xl font-extrabold text-white text-center mb-10">
          Why Choose Our E-Bikes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-slate-800/50 rounded-2xl border border-purple-500/20 shadow-lg hover:scale-105 transition-all">
            <h3 className="text-xl font-bold text-cyan-400 mb-3">Eco-Friendly</h3>
            <p className="text-gray-300">Reduce your carbon footprint and enjoy cleaner air while riding our electric bikes.</p>
          </div>
          <div className="p-6 bg-slate-800/50 rounded-2xl border border-purple-500/20 shadow-lg hover:scale-105 transition-all">
            <h3 className="text-xl font-bold text-cyan-400 mb-3">Smart & Connected</h3>
            <p className="text-gray-300">Our bikes are equipped with smart features, GPS tracking, and real-time performance metrics.</p>
          </div>
          <div className="p-6 bg-slate-800/50 rounded-2xl border border-purple-500/20 shadow-lg hover:scale-105 transition-all">
            <h3 className="text-xl font-bold text-cyan-400 mb-3">Fast & Reliable</h3>
            <p className="text-gray-300">Enjoy a smooth, powerful ride with our high-speed e-bikes built for urban commuting and adventure.</p>
          </div>
        </div>
      </div>

      {/* Developer Section */}
      <div className="max-w-7xl mx-auto py-16 px-6">
        <div className="text-center mb-14">
          <h2 className="text-5xl font-extrabold text-white mb-4 tracking-tight">
            Meet Our Team
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Behind our innovative e-bike platform is a passionate team of developers, designers, and visionaries, 
            committed to delivering exceptional digital experiences.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {developers.map((dev, idx) => (
            <DeveloperCard key={idx} {...dev} />
          ))}
        </div>
      </div>

    </div>
  );
};

export default AboutUs;
