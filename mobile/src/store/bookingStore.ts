import { create } from "zustand";
import type { StateCreator } from "zustand";

import { createBooking, getUserBookings } from "@api/bookings";
import type { Booking, Service, TimeSlot } from "@models/models";

type BookingDraft = {
  salonId: string | null;
  service: Service | null;
  date: string | null;
  timeSlot: TimeSlot | null;
  notes: string;
  paymentMethod?: string;
  totalAmount: number;
};

interface BookingState {
  bookings: Booking[];
  loading: boolean;
  draft: BookingDraft;
  fetchBookings: () => Promise<void>;
  setSalonId: (salonId: string | null) => void;
  setService: (service: Service | null) => void;
  setDate: (date: string | null) => void;
  setTimeSlot: (timeSlot: TimeSlot | null) => void;
  setNotes: (notes: string) => void;
  setPaymentMethod: (method: string | undefined) => void;
  setTotalAmount: (amount: number) => void;
  submitBooking: () => Promise<Booking | null>;
  resetDraft: () => void;
}

const initialDraft: BookingDraft = {
  salonId: null,
  service: null,
  date: null,
  timeSlot: null,
  notes: "",
  totalAmount: 0,
};

const bookingStore: StateCreator<BookingState> = (set, get) => ({
  bookings: [],
  loading: false,
  draft: initialDraft,
  async fetchBookings(): Promise<void> {
    set({ loading: true });
    try {
      const bookings = await getUserBookings();
      set({ bookings });
    } finally {
      set({ loading: false });
    }
  },
  setSalonId(salonId) {
    set((state) => ({ draft: { ...state.draft, salonId } }));
  },
  setService(service) {
    set((state) => ({
      draft: {
        ...state.draft,
        service,
        totalAmount: service?.price ?? state.draft.totalAmount,
      },
    }));
  },
  setDate(date) {
    set((state) => ({ draft: { ...state.draft, date } }));
  },
  setTimeSlot(timeSlot) {
    set((state) => ({ draft: { ...state.draft, timeSlot } }));
  },
  setNotes(notes) {
    set((state) => ({ draft: { ...state.draft, notes } }));
  },
  setPaymentMethod(method) {
    set((state) => ({ draft: { ...state.draft, paymentMethod: method } }));
  },
  setTotalAmount(amount) {
    set((state) => ({ draft: { ...state.draft, totalAmount: amount } }));
  },
  async submitBooking(): Promise<Booking | null> {
    const { draft } = get();
    if (!draft.salonId || !draft.service || !draft.date || !draft.timeSlot) {
      return null;
    }
    set({ loading: true });
    try {
      const scheduledFor = `${draft.date}T${draft.timeSlot.value}`;
      const booking = await createBooking({
        salonId: draft.salonId,
        serviceId: draft.service.id,
        scheduledFor,
        paymentMethod: draft.paymentMethod,
        totalAmount: draft.totalAmount,
      });
      set((state) => ({
        bookings: [booking, ...state.bookings],
        draft: initialDraft,
      }));
      return booking;
    } finally {
      set({ loading: false });
    }
  },
  resetDraft() {
    set({ draft: initialDraft });
  },
});

export const useBookingStore = create<BookingState>(bookingStore);
