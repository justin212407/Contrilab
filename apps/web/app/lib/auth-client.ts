import { createAuthClient } from "better-auth/react";

// Normalize the base URL to handle both www and non-www domains
const getBaseURL = () => {
  if (typeof window !== "undefined") {
    // Client-side: use current origin
    return window.location.origin;
  }
  // Server-side: use environment variable
  return (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/$/, "");
};

export const authClient = createAuthClient({
  baseURL: getBaseURL(),
  fetchOptions: {
    credentials: "include",
  },
});

export const { signOut, useSession, $Infer } = authClient;

// Social sign-in helpers
export const signInWithGithub = () => authClient.signIn.social({ provider: "github" });
export const signInWithGoogle = () => authClient.signIn.social({ provider: "google" });
