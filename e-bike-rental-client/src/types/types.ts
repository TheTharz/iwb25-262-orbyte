import type { IconType } from "react-icons";

export type BikeCategory = 'City' | 'Mountain' | 'Road' | 'Cargo';

export interface Bike {
  id: string;
  category: BikeCategory;
  locationId: string;
  location:{lon: number, lat: number};
  images: string[];
  rentalPerMinute: number;
  chargeCap: number;
  chargingTime: number;
  isAvailable: boolean;
  rating: number;
  features: string[];
  description: string;
  maxSpeed: number;
  weight: number;
}

export interface BikeDetailsProps {
  bike: Bike;
}

export interface BikeBookingCardProps {
  bike: Bike;
  rentalMinutes: number;
  onRentalMinutesChange: (minutes: number) => void;
  onBooking: () => void;
}

export interface Station {
  id: string;
  title: string;
  address: string;
  phone: string;
  bikesAvailable: number;
  bikeTypes: string[];
  image: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  operatingHours?: string;
}

export interface RentalLocation extends Station {
  totalBikes: number;
  isOpen24Hours: boolean;
  hasRepairService: boolean;
}

export interface DeveloperCardProps {
  name: string;
  role: string;
  image: string;
  github: string;
  linkedin: string;
  email: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: IconType;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export type NotificationItem = {
  id: string;
  title: string;
  message: string;
  opened: boolean;
  time: string;
};

export interface Review {
  id: string;
  bikeId: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}