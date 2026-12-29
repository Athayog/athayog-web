import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import useAuthStore from "../useAuthStore";
import { signInWithGoogle } from "@/lib/auth";
import type { ConfirmationResult, User } from "firebase/auth";

vi.mock("@/lib/firebase", () => ({
	auth: {
		onAuthStateChanged: vi.fn(),
	},
	db: {},
}));

vi.mock("@/lib/auth", () => ({
	signInWithGoogle: vi.fn(),
	signOutUser: vi.fn(),
	sendOtp: vi.fn(),
}));

vi.mock("firebase/firestore", () => ({
	doc: vi.fn(() => ({})),
	getDoc: vi.fn(() => Promise.resolve({ exists: () => false })),
	setDoc: vi.fn(() => Promise.resolve()),
}));

describe("useAuthStore", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	beforeEach(() => {
		vi.clearAllMocks();
		useAuthStore.setState({
			user: null,
			userSnapshot: null,
			loading: false,
			error: null,
			isAuthenticated: false,
			redirectPath: null,
			confirmationResult: null,
		});
	});

	it("has correct initial default state when reset", () => {
		const state = useAuthStore.getState();
		expect(state.user).toBeNull();
		expect(state.userSnapshot).toBeNull();
		expect(state.isAuthenticated).toBe(false);
		expect(state.redirectPath).toBeNull();
	});

	it("updates redirectPath correctly via setRedirectPath", () => {
		useAuthStore.getState().setRedirectPath("/account/settings");
		expect(useAuthStore.getState().redirectPath).toBe("/account/settings");

		useAuthStore.getState().setRedirectPath(null);
		expect(useAuthStore.getState().redirectPath).toBeNull();
	});

	it("clears error message via clearError", () => {
		useAuthStore.setState({ error: "Something went wrong" });
		expect(useAuthStore.getState().error).toBe("Something went wrong");

		useAuthStore.getState().clearError();
		expect(useAuthStore.getState().error).toBeNull();
	});

	it.each(["Google", "OTP"])(
		"posts the Firebase token after %s login",
		async (method) => {
			const user = {
				uid: "user-123",
				getIdToken: async () => "firebase-token",
			} as User;
			vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response()));

			if (method === "Google") {
				vi.mocked(signInWithGoogle).mockResolvedValueOnce(user);
				await useAuthStore.getState().handleSignIn();
			} else {
				useAuthStore.setState({
					confirmationResult: {
						confirm: vi.fn().mockResolvedValue({ user }),
						verificationId: "test",
					} as ConfirmationResult,
				});
				await useAuthStore.getState().handleSignInWithOtp("123456");
			}

			expect(fetch).toHaveBeenCalledWith(
				"/api/auth/session",
				expect.objectContaining({
					method: "POST",
					body: JSON.stringify({ idToken: "firebase-token" }),
				}),
			);
			expect(useAuthStore.getState()).toMatchObject({
				isAuthenticated: true,
				loading: false,
				userSnapshot: { uid: user.uid },
			});
		},
	);

	it("handles successful sign out via handleLogout", async () => {
		const { signOutUser } = await import("@/lib/auth");
		vi.mocked(signOutUser).mockResolvedValueOnce(undefined);
		vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce(new Response()));

		useAuthStore.setState({
			isAuthenticated: true,
			user: { uid: "test-user" } as User,
		});

		await useAuthStore.getState().handleLogout();

		const state = useAuthStore.getState();
		expect(state.user).toBeNull();
		expect(state.isAuthenticated).toBe(false);
		expect(state.loading).toBe(false);
	});
});
