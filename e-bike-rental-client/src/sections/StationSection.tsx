import React, { useEffect, useState } from "react";
import StationCard from "../components/StationCard";
import SectionNaming from "../components/SectionNaming";
import api from "../api/api";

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
  bikes: {
    bikeId: string;
    bikeType: string;
    isReserved: boolean;
  }[];
}

const StationsSection: React.FC = () => {
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStations = async () => {
      try {
        //alert(storageManagement.get('AUTHTOKEN') || '');

        const res = await api.getStations();
        const stationsData: Station[] = res.data.data;

        const stationsWithBikes = await Promise.all(
          stationsData.map(async (station) => {
            const bikesRes = await api.getBikesByStation(station.stationId, 50, 0);
            return {
              ...station,
              bikes: bikesRes.data.data,
              bikesAvailable: bikesRes.data.data.filter((b:any) => !b.isReserved).length,
            };
          })
        );
        console.log("Stations with bikes:", stationsWithBikes);

        setStations(stationsWithBikes);
      } catch (err) {
        console.error("Failed to fetch stations or bikes:", err);
      } finally {+94123456789
        setLoading(false);
      }
    };

    fetchStations();
  }, []);


  if (loading) {
    return (
      <section className="px-4 py-8">
        <SectionNaming name="Our E-Bike Rental Stations" />
        <p className="text-center text-gray-400">Loading stations...</p>
      </section>
    );
  }

  return (
    <section id="stations" className="px-4 py-8">
      <SectionNaming name="Our E-Bike Rental Stations" />
      <div className="space-y-6 sm:space-y-0 sm:grid sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stations.map((station) => (
            <StationCard
              key={station.stationId}
              id={station.stationId}
              image={station.imageUrl ?? "/images/bridge.jpg"}
              title={station.name}
              address={station.address}
              phone={station.phone}
              bikesAvailable={station.bikesAvailable}
              bikeTypes={["E-Bike"]}
            />
        ))}
      </div>
    </section>
  );
};

export default StationsSection;
