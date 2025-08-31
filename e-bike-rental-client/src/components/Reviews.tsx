import { Star } from 'lucide-react';
import { reviews } from '../constants/bike-review';
import type { Review } from '../types/types';

interface ReviewsProps {
  bikeId: string;
}

const Reviews: React.FC<ReviewsProps> = ({ bikeId }) => {
  const bikeReviews = reviews.filter(r => r.bikeId === bikeId);

  if (bikeReviews.length === 0) {
    return <p className="text-gray-400">No reviews yet.</p>;
  }

  return (
    <div className="space-y-4">
      {bikeReviews.map((r:Review) => (
        <div key={r.id} className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/30">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-white">{r.user}</span>
            <span className="text-xs text-gray-400">{new Date(r.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center mb-2">
            {Array.from({ length: r.rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <p className="text-gray-300">{r.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default Reviews;
