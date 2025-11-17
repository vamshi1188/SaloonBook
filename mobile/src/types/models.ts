export type User = {
  id: string;
  name: string;
  phoneNumber: string;
  avatarUrl?: string;
};

export type Salon = {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  rating: number;
  imageUrl?: string;
  distanceInKm?: number;
};

export type Service = {
  id: string;
  salonId: string;
  name: string;
  description: string;
  durationMinutes: number;
  price: number;
  imageUrl?: string;
};

export type Booking = {
  id: string;
  bookingId: string;
  salonId: string;
  salonName: string;
  serviceId: string;
  serviceName: string;
  price: number;
  scheduledFor: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  paymentStatus: "pending" | "paid" | "failed";
  paymentMethod?: string;
};

export type TimeSlot = {
  label: string;
  value: string;
  isAvailable: boolean;
};
