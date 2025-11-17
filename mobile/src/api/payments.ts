import { apiClient } from "./client";

type PaymentIntentPayload = {
  amount: number;
  currency?: string;
  salonId: string;
  serviceId: string;
};

type PaymentIntentResponse = {
  clientSecret: string;
  bookingId: string;
  amount: number;
  currency: string;
};

export const createPaymentIntent = async (
  payload: PaymentIntentPayload,
): Promise<PaymentIntentResponse> => {
  const { data } = await apiClient.post<PaymentIntentResponse>(
    "/api/payments/create-intent",
    payload,
  );
  return data;
};
