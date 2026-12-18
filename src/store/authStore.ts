import { create } from "zustand";

interface AuthStore {
    isLoggedIn: boolean;
    username: string;
    login: (username: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
    isLoggedIn: false,
    username: "",

    login: (username) => set({
        isLoggedIn: true,
        username: username
    }),

    logout: () => set({
        isLoggedIn: false,
        username: ""
    })
}));