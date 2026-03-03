"use client";
import { create } from "zustand";

interface BookingState {
  step: number;
  category: string | null;
  tier: number | null;
  selectedService: string | null;
  serviceName: string;
  serviceNameAr: string;
  timing: "asap" | "scheduled" | null;
  scheduledDate: string | null;
  scheduledTime: string | null;
  address: string;
  notes: string;
  paymentMethod: "cash" | "card" | "wallet";
  totalPrice: number;
  providerId: string | null;

  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setCategory: (cat: string) => void;
  setTier: (tier: number) => void;
  setService: (id: string, name: string, nameAr: string, price: number) => void;
  setTiming: (timing: "asap" | "scheduled") => void;
  setSchedule: (date: string, time: string) => void;
  setAddress: (address: string) => void;
  setNotes: (notes: string) => void;
  setPaymentMethod: (method: "cash" | "card" | "wallet") => void;
  setProvider: (id: string) => void;
  reset: () => void;
}

const initialState = {
  step: 0,
  category: null,
  tier: null,
  selectedService: null,
  serviceName: "",
  serviceNameAr: "",
  timing: null as "asap" | "scheduled" | null,
  scheduledDate: null,
  scheduledTime: null,
  address: "123 Maadi Street, Apt 4B, Maadi, Cairo",
  notes: "",
  paymentMethod: "cash" as const,
  totalPrice: 0,
  providerId: null,
};

export const useBookingStore = create<BookingState>((set) => ({
  ...initialState,
  setStep: (step) => set({ step }),
  nextStep: () => set((s) => ({ step: Math.min(s.step + 1, 3) })),
  prevStep: () => set((s) => ({ step: Math.max(s.step - 1, 0) })),
  setCategory: (category) => set({ category }),
  setTier: (tier) => set({ tier }),
  setService: (id, name, nameAr, price) =>
    set({ selectedService: id, serviceName: name, serviceNameAr: nameAr, totalPrice: price }),
  setTiming: (timing) => set({ timing }),
  setSchedule: (date, time) => set({ scheduledDate: date, scheduledTime: time }),
  setAddress: (address) => set({ address }),
  setNotes: (notes) => set({ notes }),
  setPaymentMethod: (method) => set({ paymentMethod: method }),
  setProvider: (id) => set({ providerId: id }),
  reset: () => set(initialState),
}));
