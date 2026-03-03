"use client";
import { create } from "zustand";

interface VisitState {
  status: "matching" | "matched" | "en_route" | "arrived" | "in_progress" | "completed" | null;
  providerEta: number;
  providerDistance: number;
  visitStep: number;
  rating: number;
  review: string;

  setStatus: (status: VisitState["status"]) => void;
  setProviderEta: (eta: number) => void;
  setVisitStep: (step: number) => void;
  setRating: (rating: number) => void;
  setReview: (review: string) => void;
  reset: () => void;
}

export const useVisitStore = create<VisitState>((set) => ({
  status: null,
  providerEta: 18,
  providerDistance: 2.3,
  visitStep: 0,
  rating: 0,
  review: "",

  setStatus: (status) => set({ status }),
  setProviderEta: (eta) => set({ providerEta: eta }),
  setVisitStep: (step) => set({ visitStep: step }),
  setRating: (rating) => set({ rating }),
  setReview: (review) => set({ review }),
  reset: () =>
    set({
      status: null,
      providerEta: 18,
      providerDistance: 2.3,
      visitStep: 0,
      rating: 0,
      review: "",
    }),
}));
