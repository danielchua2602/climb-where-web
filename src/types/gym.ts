export type Gym = {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  logo: string;
  website: string;
  rating: number;
  features?: string[];
  placeId?: string;
};
