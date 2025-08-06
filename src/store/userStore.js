import { create } from "zustand";

const useUserStore = create((set) => ({
  username: "",
  isLoggedIn: false,
  login: (name) => set({ username: name, isLoggedIn: true }),
  logout: () => set({ username: "", isLoggedIn: false }),
}));

export default useUserStore;
