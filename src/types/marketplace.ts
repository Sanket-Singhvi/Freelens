export type GearCategory =
  | "Camera"
  | "Lens"
  | "Drone"
  | "Gimbal"
  | "Lighting"
  | "Audio"
  | "Support";

export interface StudioProfile {
  id: string;
  name: string;
  city: string;
  rating: number;
  projectsDone: number;
}

export interface JobPost {
  id: string;
  title: string;
  category: "Wedding" | "Commercial" | "Documentary" | "Event" | "Music";
  location: string;
  date: string;
  budgetInr: number;
  skills: string[];
  summary: string;
  studioId: string;
}

export interface StudioProduct {
  id: string;
  studioId: string;
  name: string;
  category: GearCategory;
  condition: "New" | "Excellent" | "Good";
  quantity: number;
  dayRateInr: number;
  description: string;
}

export interface RentItem {
  id: string;
  productId: string;
  studioId: string;
  itemName: string;
  category: GearCategory;
  dayRateInr: number;
  depositInr: number;
  city: string;
  available: boolean;
  features: string[];
}
