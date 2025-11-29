import { create } from "zustand";

export const useUserStore = create((set) => ({
  userData: {
    name: "",
    email: "",
  },
  setUserData: (name: string, email: string) => {
    set({ userData: { name, email } });
  },
}));
