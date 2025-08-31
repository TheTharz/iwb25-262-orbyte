export interface Bike {
  bikeId: string;
  addedById: string;
  modelName: string;
  brand: string;
  maxSpeed: number;
  rangeKm: number;
  weightKg: number;
  imageUrl: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  isFlaggedForMaintenance: boolean;
  isReserved: boolean;
  batteryLevel: number;
  stationId: string;
}

export interface BikeCreate {
  modelName: string;
  brand: string;
  maxSpeed: number;
  rangeKm: number;
  weightKg: number;
  imageUrl?: string;
  description?: string;
  batteryLevel: number;
  stationId: string;
}

export interface BikeUpdate {
  modelName?: string;
  brand?: string;
  maxSpeed?: number;
  rangeKm?: number;
  weightKg?: number;
  imageUrl?: string;
  description?: string;
  batteryLevel?: number;
  stationId?: string;
  isActive?: boolean;
  isFlaggedForMaintenance?: boolean;
  isReserved?: boolean;
}

export interface Station {
  stationId: string;
  name: string;
  address: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  imageUrl: string;
  phone: string;
  latitude: string;
  longitude: string;
  operatingHours: string;
}

export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data?: T;
}