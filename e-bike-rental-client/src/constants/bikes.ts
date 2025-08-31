import type { Bike } from "../types/types";

export const bikes: Bike[] = [
  {
    id: "bike-001",
    category: "City",
    locationId: "central-park",
    location: { lon: -73.965355, lat: 40.782865 },
    images: [
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/544966/pexels-photo-544966.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    rentalPerMinute: 0.25,
    chargeCap: 8,
    chargingTime: 4,
    isAvailable: true,
    rating: 4.8,
    features: ["GPS Tracking", "LED Lights", "Phone Mount", "USB Charging"],
    description: "Premium electric bike with advanced features for urban commuting",
    maxSpeed: 25,
    weight: 22
  },
  {
    id: "bike-002",
    category: "Mountain",
    locationId: "central-park",
    location: { lon: -73.968285, lat: 40.785091 },
    images: [
      "https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1118448/pexels-photo-1118448.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    rentalPerMinute: 0.30,
    chargeCap: 10,
    chargingTime: 6,
    isAvailable: true,
    rating: 4.6,
    features: ["All-Terrain", "Shock Absorption", "Safety Gear", "Trail Ready"],
    description: "Rugged mountain bike perfect for off-road adventures",
    maxSpeed: 30,
    weight: 15
  },
  {
    id: "bike-003",
    category: "City",
    locationId: "central-park",
    location: { lon: -73.9712, lat: 40.7831 },
    images: [
      "https://images.pexels.com/photos/544966/pexels-photo-544966.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    rentalPerMinute: 0.15,
    chargeCap: 10,
    chargingTime: 5,
    isAvailable: false,
    rating: 4.5,
    features: ["Comfort Seat", "Basket", "Bell", "Reflectors", "Safety Gear"],
    description: "Classic city bike designed for comfortable urban rides",
    maxSpeed: 20,
    weight: 12
  },
  {
    id: "bike-004",
    category: "Road",
    locationId: "central-park",
    location: { lon: -73.9735, lat: 40.7808 },
    images: [
      "https://images.pexels.com/photos/1118448/pexels-photo-1118448.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/544966/pexels-photo-544966.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    rentalPerMinute: 0.35,
    chargeCap: 12,
    chargingTime: 3,
    isAvailable: true,
    rating: 4.9,
    features: ["Premium Battery", "Smart Lock", "App Control", "Anti-Theft"],
    description: "Top-tier electric bike with smart connectivity features",
    maxSpeed: 28,
    weight: 25
  },
  {
    id: "bike-005",
    category: "Mountain",
    locationId: "brooklyn-bridge",
    location: { lon: -73.9969, lat: 40.7061 },
    images: [
      "https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1118448/pexels-photo-1118448.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    rentalPerMinute: 0.28,
    chargeCap: 14,
    chargingTime: 7,
    isAvailable: true,
    rating: 4.7,
    features: ["Carbon Frame", "Hydraulic Brakes", "27-Speed", "Lightweight"],
    description: "Professional mountain bike for serious trail enthusiasts",
    maxSpeed: 35,
    weight: 13
  },
  {
    id: "bike-006",
    category: "City",
    locationId: "brooklyn-bridge",
    location: { lon: -73.9975, lat: 40.7057 },
    images: [
      "https://images.pexels.com/photos/544966/pexels-photo-544966.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    rentalPerMinute: 0.18,
    chargeCap: 9,
    chargingTime: 4,
    isAvailable: true,
    rating: 4.4,
    features: ["Step-Through Frame", "Chain Guard", "Kickstand", "Lights"],
    description: "Easy-to-ride city bike perfect for leisurely exploration",
    maxSpeed: 18,
    weight: 14
  },
  {
    id: "bike-007",
    category: "Mountain",
    locationId: "times-square",
    location: { lon: -73.9855, lat: 40.7580 },
    images: [
      "https://images.pexels.com/photos/1118448/pexels-photo-1118448.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/544966/pexels-photo-544966.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    rentalPerMinute: 0.40,
    chargeCap: 16,
    chargingTime: 2,
    isAvailable: true,
    rating: 4.9,
    features: ["Fast Charging", "Long Range", "Digital Display", "Bluetooth", "Anti-Theft"],
    description: "High-performance electric bike with extended range and fast charging",
    maxSpeed: 32,
    weight: 28
  },
  {
    id: "bike-008",
    category: "Road",
    locationId: "times-square",
    location: { lon: -73.9862, lat: 40.7577 },
    images: [
      "https://images.pexels.com/photos/544966/pexels-photo-544966.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    rentalPerMinute: 0.38,
    chargeCap: 15,
    chargingTime: 3,
    isAvailable: true,
    rating: 4.7,
    features: ["Aerodynamic Design", "Lightweight Frame", "Race Ready"],
    description: "Speed-focused road bike for competitive and fast rides",
    maxSpeed: 33,
    weight: 11
  },
  {
    id: "bike-009",
    category: "City",
    locationId: "times-square",
    location: { lon: -73.9851, lat: 40.7590 },
    images: [
      "https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/544966/pexels-photo-544966.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    rentalPerMinute: 0.20,
    chargeCap: 10,
    chargingTime: 5,
    isAvailable: true,
    rating: 4.5,
    features: ["Comfy Seat", "Basket", "City Gears"],
    description: "Urban-friendly bike with comfort and convenience in mind",
    maxSpeed: 20,
    weight: 13
  },
  {
    id: "bike-010",
    category: "Mountain",
    locationId: "brooklyn-bridge",
    location: { lon: -73.9971, lat: 40.7065 },
    images: [
      "https://images.pexels.com/photos/1118448/pexels-photo-1118448.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/544966/pexels-photo-544966.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    rentalPerMinute: 0.29,
    chargeCap: 12,
    chargingTime: 6,
    isAvailable: true,
    rating: 4.6,
    features: ["Off-Road Tires", "Durable Frame", "Shock Absorbers"],
    description: "Mountain bike that thrives in rugged terrains",
    maxSpeed: 27,
    weight: 16
  },
  {
    id: "bike-011",
    category: "Road",
    locationId: "central-park",
    location: { lon: -73.9642, lat: 40.7812 },
    images: [
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/544966/pexels-photo-544966.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    rentalPerMinute: 0.36,
    chargeCap: 13,
    chargingTime: 4,
    isAvailable: true,
    rating: 4.8,
    features: ["Performance Tires", "Carbon Frame", "Ultra-Light"],
    description: "Elite road bike for speed lovers",
    maxSpeed: 34,
    weight: 10
  },
  {
    id: "bike-012",
    category: "City",
    locationId: "brooklyn-bridge",
    location: { lon: -73.9963, lat: 40.7070 },
    images: [
      "https://images.pexels.com/photos/544966/pexels-photo-544966.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    rentalPerMinute: 0.22,
    chargeCap: 11,
    chargingTime: 5,
    isAvailable: false,
    rating: 4.3,
    features: ["Step-Through Frame", "Basket", "Bell", "Lights"],
    description: "Practical city bike with great comfort features",
    maxSpeed: 19,
    weight: 15
  }
];
