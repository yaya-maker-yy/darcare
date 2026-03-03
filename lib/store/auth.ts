"use client";
import { create } from "zustand";

type UserType = "patient" | "provider" | "admin";

interface AuthState {
  isAuthenticated: boolean;
  userType: UserType;
  user: {
    name: string;
    nameAr: string;
    email: string;
    phone: string;
    initials: string;
  };
  setUserType: (type: UserType) => void;
  login: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  userType: "patient",
  user: {
    name: "Yaya",
    nameAr: "يايا",
    email: "yeldarawy@gmail.com",
    phone: "01012345678",
    initials: "YE",
  },
  setUserType: (type) => set({ userType: type }),
  login: () => set({ isAuthenticated: true }),
  logout: () => set({ isAuthenticated: false }),
}));
