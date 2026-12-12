export type VehicleCondition = 'Foreign Used' | 'Nigerian Used' | 'Brand New';
export type TransmissionType = 'Automatic' | 'Manual';
export type VehicleStatus = 'Available' | 'Sold';

export interface VehicleImage {
  url: string;
  caption: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  make: string;
  model: string;
  trim: string;
  year: number;
  priceNaira: number | null; // null when explicitly listed as "Price: DM / On Enquiry"
  priceNote?: string;
  condition: VehicleCondition;
  conditionBadge: string; // e.g., "Foreign Used" or "Belgium Standard" or "Clean Used"
  transmission: TransmissionType;
  mileage?: string; // strictly included only when verified in listing/odometer
  engine?: string;
  color: string;
  location: string;
  status: VehicleStatus;
  postedDate: string; // ISO date from verified post timestamp
  postedLabel: string; // Human-readable date
  featured?: boolean;
  latestArrival?: boolean;
  summary: string;
  highlights: string[];
  images: VehicleImage[];
  sourceUrl: string;
}

export interface SocialPost {
  id: string;
  title: string;
  caption: string;
  dateLabel: string;
  imageUrl: string;
  postUrl: string;
  location?: string;
}

export type PageRoute = 'home' | 'inventory' | 'vehicle' | 'about' | 'contact';
