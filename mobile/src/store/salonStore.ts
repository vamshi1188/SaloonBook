import { create } from "zustand";
import type { StateCreator } from "zustand";

import { getAllSalons, getSalonById, getServices } from "@api/salons";
import type { Salon, Service } from "@models/models";

interface SalonState {
  salons: Salon[];
  selectedSalon: Salon | null;
  servicesBySalon: Record<string, Service[]>;
  loading: boolean;
  fetchSalons: () => Promise<void>;
  fetchSalonDetails: (salonId: string) => Promise<void>;
  selectSalon: (salon: Salon | null) => void;
}

const salonStore: StateCreator<SalonState> = (set, get) => ({
  salons: [],
  selectedSalon: null,
  servicesBySalon: {},
  loading: false,
  async fetchSalons(): Promise<void> {
    set({ loading: true });
    try {
      const salons = await getAllSalons();
      set({ salons });
    } finally {
      set({ loading: false });
    }
  },
  async fetchSalonDetails(salonId: string): Promise<void> {
    set({ loading: true });
    try {
      const [salon, services] = await Promise.all([
        getSalonById(salonId),
        getServices(salonId),
      ]);
      const mergedServices = { ...get().servicesBySalon, [salonId]: services };
      set({ selectedSalon: salon, servicesBySalon: mergedServices });
    } finally {
      set({ loading: false });
    }
  },
  selectSalon(salon: Salon | null) {
    set({ selectedSalon: salon });
  },
});

export const useSalonStore = create<SalonState>(salonStore);
