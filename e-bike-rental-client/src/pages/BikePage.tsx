import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Phone, Clock, Star, Bike as BikeIcon, Users, Zap } from 'lucide-react';
import BikeSection from '../sections/BikeSection';
import { useLoader } from '../utils/useLoader';
import api from '../api/api';

interface Station {
  stationId: string;
  name: string;
  description: string;
  address: string;
  latitude: string;
  longitude: string;
  phone: string;
  operatingHours: string; 
  imageUrl?: string;
  createdAt: {
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
    second: number;
  };
  bikesAvailable: number;
  bikes: any[];
}

const BikePage: React.FC = () => {
  const { locationId } = useParams<{ locationId: string }>();
  const { showLoader, hideLoader } = useLoader();
  const [station, setStation] = useState<Station | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!locationId) return;

    const fetchStation = async () => {
      showLoader();
      try {
        const res = await api.getStations();
        const fetchedStation = res.data.data.find((s: Station) => s.stationId === locationId);
        if (fetchedStation) {
          const bikesRes = await api.getBikesByStation(locationId,50, 0);
          fetchedStation.bikes = bikesRes.data.data;
          fetchedStation.bikesAvailable = fetchedStation.bikes.filter((b:any) => !b.isReserved).length;
          setStation(fetchedStation);
        }
      } catch (err) {
        console.error('Failed to fetch station:', err);
      } finally {
        setLoading(false);
        hideLoader();
      }
    };

    fetchStation();
  }, [locationId]);

  if (!locationId || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-xl">
        Loading...
      </div>
    );
  }

  if (!station) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-xl">
        Station Not Found
      </div>
    );
  }

  const bikeTypes = [...new Set(station.bikes.map(b => b.bikeType))];

  return (
    <div className="min-h-screen w-full mt-15 lg:mt-0">
      <div className="relative lg:h-[70vh] overflow-hidden rounded-b-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${station.imageUrl})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-light-blue/40  to-dark-gray/40" />
        <div className="relative h-full flex items-center mt-10 lg:mt-0">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-6 border border-white/20">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-medium text-white">Bike Rental Station</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-white mb-6 leading-tight">
                {station.name}
              </h1>
              <p className="text-xl lg:text-2xl text-gray-200 mb-8 leading-relaxed max-w-2xl">
                {station.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                  <div className="flex items-center gap-3 text-white">
                    <MapPin className="w-5 h-5 text-cyan-400" />
                    <div>
                      <div className="font-medium">Address</div>
                      <div className="text-sm text-gray-300">{station.address}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                  <div className="flex items-center gap-3 text-white">
                    <Phone className="w-5 h-5 text-green-400" />
                    <div>
                      <div className="font-medium">Contact</div>
                      <div className="text-sm text-gray-300">{station.phone}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                  <div className="flex items-center gap-3 text-white">
                    <Clock className="w-5 h-5 text-orange-400" />
                    <div>
                      <div className="font-medium">Operating Hours</div>
                      <div className="text-sm text-gray-300">{station.operatingHours}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                  <div className="flex items-center gap-3 text-white">
                    <BikeIcon className="w-5 h-5 text-purple-400" />
                    <div>
                      <div className="font-medium">Bike Types</div>
                      <div className="text-sm text-gray-300">{bikeTypes.join(', ')}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative -mt-20 container mx-auto px-6 lg:px-8 z-10">
        <div className="bg-black backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-purple-500/20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center group cursor-pointer">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-cyan-500/30">
                <BikeIcon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-black text-white mb-1">{station.bikesAvailable}</div>
              <div className="text-gray-400 font-medium">Bikes Available</div>
            </div>

            <div className="text-center group cursor-pointer">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-green-500/30">
                <Star className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-black text-white mb-1">{bikeTypes.length}</div>
              <div className="text-gray-400 font-medium">Bike Types</div>
            </div>

            <div className="text-center group cursor-pointer">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-purple-500/30">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-black text-white mb-1">24/7</div>
              <div className="text-gray-400 font-medium">Service</div>
            </div>

            <div className="text-center group cursor-pointer">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-orange-500/30">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-black text-white mb-1">4.8</div>
              <div className="text-gray-400 font-medium">Rating</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-8 py-16">
        <BikeSection locationId={locationId} />
      </div>
    </div>
  );
};

export default BikePage;
