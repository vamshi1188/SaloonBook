import { apiClient } from "./client";
import type { Booking } from "@models/models";

type CreateBookingPayload = {
  salonId: string;
  serviceId: string;
  scheduledFor: string;
  paymentMethod?: string;
  paymentIntentId?: string;
  totalAmount: number;
};

export const createBooking = async (payload: CreateBookingPayload): Promise<Booking> => {
  const { data } = await apiClient.post<Booking>("/api/bookings", {
    bookingId: payload.paymentIntentId,
    salonId: payload.salonId,
    styleIds: [payload.serviceId],
    totalAmount: payload.totalAmount,
    scheduledFor: payload.scheduledFor,
    paymentMethod: payload.paymentMethod,
  });
  return data;
};

export const getUserBookings = async (): Promise<Booking[]> => {
  const { data } = await apiClient.get<Booking[]>("/api/bookings");
  return data;
};
