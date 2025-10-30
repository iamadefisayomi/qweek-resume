import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  auth,
  googleProvider,
  twitterProvider
} from "@/firebase/init";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
  User as FirebaseUser,
  getAdditionalUserInfo
} from "firebase/auth";
import { getFirebaseError } from "@/firebase/firebaseErrors";
import Routes from "@/Routes";
import axiosInstance from "@/utils/axiosInstance";
import Cookies from "js-cookie";
import { errorMessage } from "@/constants";

// Session utilities
const createSession = async (idToken: string) => {
  const { data } = await axiosInstance.post("/api/auth/session", { idToken }, { withCredentials: true });
  return data as { success: boolean; message: string; data: object };
};

const deleteSession = async () => {
  const { data } = await axiosInstance.delete("/api/auth/session", { withCredentials: true });
  return data as { success: boolean; message: string; data: object };
};

const getUserClaims = async () => {
  try {
    const { data } = await axiosInstance.get("/api/auth/session", { withCredentials: true });
    return data.data;
  } catch (err) {
    console.error("Error fetching user claims:", err);
    return null;
  }
};

// Store types
type AuthProps = { redirectUrl?: string; success: boolean; message?: string };
interface Claims extends Record<string, any> {
  accountType?: string;
}
interface AuthState {
  user: FirebaseUser | null;
  claims: Claims | null;
  isLoading: boolean;
  error: string | null;
  initialize: () => void;
  refreshUser: () => Promise<void>;
  logout: () => Promise<AuthProps>;
  signinWithEmail: (
    email: string,
    password: string,
  ) => Promise<AuthProps>;
  googleLogin: () => Promise<AuthProps>;
  twitterLogin: () => Promise<AuthProps>;
  sendResetPasswordLink: (email: string) => Promise<AuthProps>;
}

const useAuth = create<AuthState>()(
  persist<AuthState>(
    (set, get): AuthState => ({
      user: null,
      claims: null,
      isLoading: true,
      error: null,

      initialize: () => set({ isLoading: true }),

      refreshUser: async () => {
        const user = auth.currentUser;
        if (!user) return;

        await user.reload();
        const updatedUser = auth.currentUser;
        const claims = await getUserClaims();

        set({ user: updatedUser, claims, isLoading: false });

        if (claims?.accountType) {
          Cookies.set("accountType", claims.accountType, { path: "/" });
        } else {
          Cookies.remove("accountType");
        }
      },

      logout: async () => {
        try {
          set({ isLoading: true });
          const { success, message } = await deleteSession();
          if (!success) throw new Error(message);

          await auth.signOut();
          set({ user: null, claims: null, isLoading: false });
          Cookies.remove("accountType");

          return { success: true, message: "Have a great day." };
        } catch (error: any) {
          set({ isLoading: false, error: error.message });
          return errorMessage(getFirebaseError(error.code));
        }
      },

      signinWithEmail: async (email, password) => {
        try {
          set({ isLoading: true, error: null });

          let userCredential;
          let isNewUser = false;

          try {
            userCredential = await signInWithEmailAndPassword(auth, email, password);
          } catch (error: any) {
            if (["auth/user-not-found", "auth/invalid-credential"].includes(error.code)) {
              userCredential = await createUserWithEmailAndPassword(auth, email, password);
              isNewUser = true;
            } else {
              throw error;
            }
          }

          const user = userCredential.user;
          const token = await user.getIdToken();
          const { success, message } = await createSession(token);

          if (!success) throw new Error(message);

          set({ user, isLoading: false });

          return {
            success: true,
            message: isNewUser ? "Welcome to Qweek-Resume!" : `Welcome back, ${user.displayName?.split(" ")[0] || ""}!`,
            redirectUrl: isNewUser ? Routes.dashboard.profile : Routes.dashboard.home
          };
        } catch (error: any) {
          set({ user: null, isLoading: false, error: error.message });
          return errorMessage(getFirebaseError(error.code));
        }
      },

      googleLogin: async () => {
        try {
          const result = await signInWithPopup(auth, googleProvider);
          const user = result.user;
          const token = await user.getIdToken();
          const { success, message } = await createSession(token);

          if (!success) throw new Error(message);

          const isNewUser = getAdditionalUserInfo(result)?.isNewUser ?? false;

          set({ user, error: null });

          return {
            success: true,
            message: isNewUser ? "Welcome to Qweek-Resume!" : `Welcome back, ${user.displayName?.split(" ")[0] || ""}!`,
            redirectUrl: isNewUser ? Routes.dashboard.profile : Routes.dashboard.home
          };
        } catch (error: any) {
          set({ user: null, error: error.message });
          return errorMessage(getFirebaseError(error.code));
        }
      },

      twitterLogin: async () => {
        try {
          const result = await signInWithPopup(auth, twitterProvider);
          const user = result.user;
          const token = await user.getIdToken();
          const { success, message } = await createSession(token);

          if (!success) throw new Error(message);

          const isNewUser = getAdditionalUserInfo(result)?.isNewUser ?? false;

          set({ user, error: null });

          return {
            success: true,
            message: isNewUser ? "Welcome to Qweek-Resume!" : `Welcome back, ${user.displayName?.split(" ")[0] || ""}!`,
            redirectUrl: isNewUser ? Routes.dashboard.profile : Routes.dashboard.home
          };
        } catch (error: any) {
          set({ user: null, error: error.message });
          return errorMessage(getFirebaseError(error.code));
        }
      },

      sendResetPasswordLink: async (email) => {
        try {
          await sendPasswordResetEmail(auth, email);
          return {
            success: true,
            message: `Password reset link sent to ${email}.`
          };
        } catch (error: any) {
          set({ error: error.message });
          return errorMessage(getFirebaseError(error.code));
        }
      }
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => sessionStorage)
    }
  )
);

onAuthStateChanged(auth, async (user) => {
  try {
    if (user) {
      await user.reload();
      const updatedUser = auth.currentUser;
      const token = await updatedUser?.getIdToken();
      const claims = await getUserClaims();
      await createSession(token!);

      useAuth.setState({ user: updatedUser, claims, isLoading: false, error: null });

      if (claims?.accountType) {
        Cookies.set("accountType", claims.accountType, { path: "/" });
      } else {
        Cookies.remove("accountType");
      }
    } else {
      useAuth.setState({ user: null, claims: null, isLoading: false });
      Cookies.remove("accountType");
      await deleteSession();
    }
  } catch (err) {
    console.error("Auth sync error:", err);
    useAuth.setState({ user: null, claims: null, isLoading: false, error: "Session error." });
    Cookies.remove("accountType");
    await deleteSession();
  }
});

export default useAuth;
