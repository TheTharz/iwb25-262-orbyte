import type { Station } from '../types/types';

export const stations: Station[] = [
  {
    id: "central-park",
    title: "Central Park Station",
    address: "123 Park Avenue, New York, NY 10021",
    phone: "+1 (555) 123-4567",
    bikesAvailable: 15,
    bikeTypes: ["Electric", "Mountain", "City"],
    image: "/images/park.jpg",
    coordinates: { lat: 40.7829, lng: -73.9654 },
    operatingHours: "24/7"
  },
  {
    id: "brooklyn-bridge",
    title: "Brooklyn Bridge Hub",
    address: "456 Bridge Street, Brooklyn, NY 11201",
    phone: "+1 (555) 234-5678",
    bikesAvailable: 22,
    bikeTypes: ["Electric", "City", "Mountain"],
    image: "/images/bridge.jpg",
    coordinates: { lat: 40.7061, lng: -73.9969 },
    operatingHours: "6:00 AM - 10:00 PM"
  },
  {
    id: "times-square",
    title: "Times Square Express",
    address: "789 Broadway, New York, NY 10019",
    phone: "+1 (555) 345-6789",
    bikesAvailable: 8,
    bikeTypes: ["Electric", "City"],
    image: "/images/town.jpg",
    coordinates: { lat: 40.7580, lng: -73.9855 },
    operatingHours: "24/7"
  },
  {
    id: "high-line",
    title: "High Line Park",
    address: "321 10th Avenue, New York, NY 10001",
    phone: "+1 (555) 456-7890",
    bikesAvailable: 18,
    bikeTypes: ["Electric", "City", "Mountain"],
    image: "/images/central.jpg",
    coordinates: { lat: 40.7480, lng: -74.0048 },
    operatingHours: "7:00 AM - 11:00 PM"
  },
  {
    id: "soho-hub",
    title: "SoHo Central",
    address: "12 Mercer Street, New York, NY 10012",
    phone: "+1 (555) 567-8901",
    bikesAvailable: 12,
    bikeTypes: ["City", "Mountain"],
    image: "/images/park.jpg",
    coordinates: { lat: 40.7233, lng: -74.0020 },
    operatingHours: "6:00 AM - 12:00 AM"
  },
  {
    id: "chelsea-market",
    title: "Chelsea Market Station",
    address: "75 9th Avenue, New York, NY 10011",
    phone: "+1 (555) 678-9012",
    bikesAvailable: 10,
    bikeTypes: ["Electric", "City"],
    image: "/images/bridge.jpg",
    coordinates: { lat: 40.7420, lng: -74.0050 },
    operatingHours: "24/7"
  },
  {
    id: "union-square",
    title: "Union Square Hub",
    address: "200 Park Avenue South, New York, NY 10003",
    phone: "+1 (555) 789-0123",
    bikesAvailable: 20,
    bikeTypes: ["City", "Electric"],
    image: "/images/town.jpg",
    coordinates: { lat: 40.7359, lng: -73.9911 },
    operatingHours: "5:00 AM - 11:00 PM"
  },
  {
    id: "grand-central",
    title: "Grand Central Station",
    address: "89 E 42nd Street, New York, NY 10017",
    phone: "+1 (555) 890-1234",
    bikesAvailable: 25,
    bikeTypes: ["Electric", "City", "Mountain"],
    image: "/images/central.jpg",
    coordinates: { lat: 40.7527, lng: -73.9772 },
    operatingHours: "24/7"
  },
  {
    id: "washington-square",
    title: "Washington Square Park",
    address: "Greenwich Village, New York, NY 10012",
    phone: "+1 (555) 901-2345",
    bikesAvailable: 14,
    bikeTypes: ["City", "Mountain"],
    image: "/images/park.jpg",
    coordinates: { lat: 40.7308, lng: -73.9973 },
    operatingHours: "6:00 AM - 12:00 AM"
  },
  {
    id: "battery-park",
    title: "Battery Park Station",
    address: "State Street, New York, NY 10004",
    phone: "+1 (555) 012-3456",
    bikesAvailable: 9,
    bikeTypes: ["Electric", "City"],
    image: "/images/bridge.jpg",
    coordinates: { lat: 40.7033, lng: -74.0170 },
    operatingHours: "24/7"
  },
  {
    id: "flatiron",
    title: "Flatiron District Hub",
    address: "175 5th Avenue, New York, NY 10010",
    phone: "+1 (555) 123-7890",
    bikesAvailable: 17,
    bikeTypes: ["City", "Mountain"],
    image: "/images/town.jpg",
    coordinates: { lat: 40.7411, lng: -73.9897 },
    operatingHours: "6:00 AM - 10:00 PM"
  },
  {
    id: "lincoln-center",
    title: "Lincoln Center Station",
    address: "10 Lincoln Center Plaza, New York, NY 10023",
    phone: "+1 (555) 234-8901",
    bikesAvailable: 13,
    bikeTypes: ["Electric", "City"],
    image: "/images/central.jpg",
    coordinates: { lat: 40.7725, lng: -73.9835 },
    operatingHours: "7:00 AM - 11:00 PM"
  }
];
