import type { Review } from "../types/types";

export const reviews: Review[] = [
  {
    id: 'r1',
    bikeId: 'bike-001',
    user: 'John Doe',
    rating: 5,
    comment: 'Amazing ride! Smooth and fast.',
    date: '2025-08-10',
  },
  {
    id: 'r2',
    bikeId: 'bike-001',
    user: 'Jane Smith',
    rating: 4,
    comment: 'Great bike, but battery could last longer.',
    date: '2025-08-12',
  },
  {
    id: 'r3',
    bikeId: 'bike-002',
    user: 'Alex Kim',
    rating: 5,
    comment: 'Perfect for city rides.',
    date: '2025-08-11',
  },
];
