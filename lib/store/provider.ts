"use client";
import { create } from "zustand";

interface ProviderAppState {
  isOnline: boolean;
  activeJobId: string | null;
  visitStep: number;
  visitNotes: string;

  toggleOnline: () => void;
  setActiveJob: (jobId: string | null) => void;
  setVisitStep: (step: number) => void;
  setVisitNotes: (notes: string) => void;
  reset: () => void;
}

export const useProviderAppStore = create<ProviderAppState>((set) => ({
  isOnline: true,
  activeJobId: null,
  visitStep: 0,
  visitNotes: "",

  toggleOnline: () => set((s) => ({ isOnline: !s.isOnline })),
  setActiveJob: (jobId) => set({ activeJobId: jobId }),
  setVisitStep: (step) => set({ visitStep: step }),
  setVisitNotes: (notes) => set({ visitNotes: notes }),
  reset: () =>
    set({ isOnline: true, activeJobId: null, visitStep: 0, visitNotes: "" }),
}));
