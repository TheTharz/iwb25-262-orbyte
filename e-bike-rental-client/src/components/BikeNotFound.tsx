import React from 'react';

interface BikeNotFoundProps {
  onGoBack: () => void;
}

const BikeNotFound: React.FC<BikeNotFoundProps> = ({ onGoBack }) => {
  return (
    <div className="text-center py-20 bg-black text-white rounded-2xl">
      <h2 className="text-3xl font-bold mb-4">Bike not found</h2>
      <p className="text-gray-400">The bike you are looking for does not exist.</p>
      <button
        onClick={onGoBack}
        className="mt-6 px-6 py-3 bg-cyan-500 text-white rounded-xl hover:bg-cyan-600 transition-all"
      >
        Go Back
      </button>
    </div>
  );
};

export default BikeNotFound;