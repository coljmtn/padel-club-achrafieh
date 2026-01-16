
export enum CourtType {
  INDOOR = 'Indoor',
  OUTDOOR = 'Outdoor',
  PANORAMIC = 'Panoramique'
}

export interface Court {
  id: string;
  name: string;
  type: CourtType;
  pricePerHour: number;
  image: string;
  rating: number;
  features: string[];
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface Booking {
  id: string;
  courtId: string;
  courtName: string;
  userName: string;
  userPhone: string;
  date: string;
  time: string;
  totalPrice: number;
  status: 'confirmed' | 'pending';
  createdAt: string;
}
