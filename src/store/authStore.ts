import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthStore {
    isLoggedIn: boolean;
    username: string;
    token: string;
    login: (username: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
    persist(
        (set) => ({
            isLoggedIn: false,
            username: "",
            token: "",

            login: (username) => set({
                isLoggedIn: true,
                username: username,
                token: "demo-token-" + Date.now()
            }),

            logout: () => set({
                isLoggedIn: false,
                username: "",
                token: ""
            })
        }),
        {
            name: "auth-storage"
        }
    )
);