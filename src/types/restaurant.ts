export type BusinessType = 'pizza_shop' | 'restaurant' | 'fast_food' | 'bakery_cafe';

export interface RestaurantBranch {
  id: string;
  name: string;
  type: BusinessType;
  tagline: string;
  cuisineTags: string[];
  city: string;
  areaName: string;
  address: string;
  coords: {
    lat: number;
    lng: number;
  };
  image: string;
  logo?: string;
  rating: number;
  reviewCount: number;
  isOpen: boolean;
  openingHours: string;
  deliveryAvailable: boolean;
  baseDeliveryFee: number;
  freeDeliveryThreshold: number;
  minOrder: number;
  phone: string;
  specialDeals?: string;
  popularDishNames: string[];
  signatureCategory: string;
}

export interface UserLocation {
  lat: number;
  lng: number;
  city: string;
  areaName: string;
  isLiveGps: boolean;
  formattedAddress?: string;
}

export interface CityPreset {
  id: string;
  cityName: string;
  defaultArea: string;
  coords: {
    lat: number;
    lng: number;
  };
  popularAreas: { name: string; lat: number; lng: number }[];
}
