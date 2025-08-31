import React from "react";
import { useNavigate } from "react-router-dom";

interface Station {
  id: string;
  image: string;
  title: string;
  address: string;
  phone: string;
  bikesAvailable: number;
  bikeTypes: string[];
}

const StationCard: React.FC<Station> = ({
  id,
  image,
  title,
  address,
  phone,
  bikesAvailable,
  bikeTypes,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/bikes/${id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer bg-black text-white flex flex-col shadow-lg overflow-hidden rounded-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-xl"
    >
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-48 sm:h-56 md:h-40 lg:h-48 object-cover grayscale hover:grayscale-0 transition duration-300"
        />
        <div className="absolute bottom-0 left-0 w-full border-b-4 border-sky-400">
          <div className="absolute -bottom-2 left-4 w-4 h-4 bg-black border-4 border-sky-400 rounded-full"></div>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <h2 className="font-bold uppercase text-base sm:text-lg leading-tight">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-gray-300">{address}</p>
        <p className="text-sky-400 font-bold text-sm sm:text-base">
          P: {phone}
        </p>

        <div className="flex justify-between text-xs sm:text-sm text-gray-300 border-t border-gray-700 pt-2">
          <span>
            Bikes:{" "}
            <span className="text-white font-bold">{bikesAvailable}</span>
          </span>
          <span>
            Types: <span className="text-white">{bikeTypes.join(", ")}</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default StationCard;
