export type Station = {
  stationId: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  availableBikes: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  description?: string;
  imageUrl?: string;
  phone?: string;
  operatingHours?: string;
};

export type StationCreate = {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  description?: string;
  imageUrl?: string;
  phone?: string;
  operatingHours?: string;
};

export type StationUpdate = StationCreate;
