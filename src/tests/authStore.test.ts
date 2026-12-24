import { describe, it, expect, beforeEach } from "vitest";
import { useAuthStore } from "../store/authStore";

describe("Authentication Store", () => {
    beforeEach(() => {
        useAuthStore.getState().logout();
    });

    it("starts logged out", () => {
        expect(useAuthStore.getState().isLoggedIn).toBe(false);
    });

    it("logs in a user", () => {
        useAuthStore.getState().login("student");
        expect(useAuthStore.getState().isLoggedIn).toBe(true);
        expect(useAuthStore.getState().username).toBe("student");
    });

    it("creates an authentication token", () => {
        useAuthStore.getState().login("student");
        expect(useAuthStore.getState().token).not.toBe("");
    });

    it("clears authentication when logging out", () => {
        useAuthStore.getState().login("student");
        useAuthStore.getState().logout();
        expect(useAuthStore.getState().isLoggedIn).toBe(false);
        expect(useAuthStore.getState().username).toBe("");
        expect(useAuthStore.getState().token).toBe("");
    });
});