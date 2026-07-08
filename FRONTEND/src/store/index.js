import { create } from "zustand";

export const useAppstore = create((set) => ({
  userInfo: undefined,
  setUserInfo: (userInfo) => set({ userInfo }),
}));
