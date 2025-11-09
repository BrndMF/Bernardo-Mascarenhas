export interface Bike {
  id: number;
  brand: string;
  model: string;
  price: number;
  description: string;
  specs: { label: string; value: string }[];
  images: string[];
}

export interface WorkshopService {
  id: number;
  name: string;
  description: string;
  price?: number;
}

export type Tab = 'about' | 'showroom' | 'workshop' | 'bikefit' | 'contact';