export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  comment: string;
  location: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    rating: 5,
    comment: "Amazing service! The bikes are well-maintained and the app is super easy to use. Perfect for my daily commute.",
    location: "Birmingham City Centre",
    avatar: "👩‍💼"
  },
  {
    id: 2,
    name: "Mike Chen",
    rating: 5,
    comment: "Love the eco-friendly approach! Great way to explore the city while reducing my carbon footprint.",
    location: "Jewellery Quarter",
    avatar: "👨‍💻"
  },
  {
    id: 3,
    name: "Emma Thompson",
    rating: 4,
    comment: "Amazing service! The bikes are well-maintained and the app is super easy to use. Perfect for my daily commute.",
    location: "Digbeth",
    avatar: "👩‍🎓"
  },
  {
    id: 4,
    name: "David Rodriguez",
    rating: 5,
    comment: "Amazing service! The bikes are well-maintained and the app is super easy to use. Perfect for my daily commute.",
    location: "Edgbaston",
    avatar: "👨‍🏫"
  },
  {
    id: 5,
    name: "Lisa Wang",
    rating: 5,
    comment: "Amazing service! The bikes are well-maintained and the app is super easy to use. Perfect for my daily commute.",
    location: "Moseley",
    avatar: "👩‍🎨"
  },
  {
    id: 6,
    name: "James Miller",
    rating: 4,
    comment: "Amazing service! The bikes are well-maintained and the app is super easy to use. Perfect for my daily commute.",
    location: "Harborne",
    avatar: "👨‍🔬"
  }
];