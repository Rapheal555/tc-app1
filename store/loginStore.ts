import { router } from "expo-router";
import { create } from "zustand";

export const useLoginStore = create((set) => ({
  isLoggedIn: false,
  login: () => {
    set({ isLoggedIn: true });
    router.replace("/(tabs)/profile");
  },
  logout: () => set({ isLoggedIn: false }),
}));
