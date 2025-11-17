import { apiClient } from "./client";
import type { Salon, Service } from "@models/models";

export const getAllSalons = async (): Promise<Salon[]> => {
  const { data } = await apiClient.get<Salon[]>("/api/services");
  // Backend returns services separate; in mobile we expect salons endpoint, adjust if necessary
  return data;
};

export const getSalonById = async (salonId: string): Promise<Salon> => {
  const { data } = await apiClient.get<Salon>(`/api/salons/${salonId}`);
  return data;
};

export const getServices = async (salonId: string): Promise<Service[]> => {
  const { data } = await apiClient.get<Service[]>(`/api/services/${salonId}/styles`);
  return data;
};
