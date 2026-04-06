import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { onAuthStateChanged, signInWithPopup, signOut, User as FirebaseUser } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";

export type UserRole = "admin" | "client";

interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  isAuthReady: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  loginWithGoogle: (requestedRole?: UserRole) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USERS = [
  { id: "1", email: "admin@example.com", password: "admin123", name: "Admin User", role: "admin" as UserRole },
  { id: "2", email: "client@example.com", password: "client123", name: "John Client", role: "client" as UserRole },
];

const ADMIN_EMAILS = new Set(
  (import.meta.env.VITE_ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
);

const getRoleForEmail = (email: string, requestedRole: UserRole = "client"): UserRole => {
  const normalizedEmail = email.toLowerCase();
  if (requestedRole === "admin" && !ADMIN_EMAILS.has(normalizedEmail)) {
    throw new Error("This Google account is not authorized for admin access.");
  }
  if (requestedRole === "admin") return "admin";
  return ADMIN_EMAILS.has(normalizedEmail) ? "admin" : "client";
};

const mapFirebaseUserToUser = (firebaseUser: FirebaseUser): User => {
  const email = firebaseUser.email || "";
  return {
    id: firebaseUser.uid,
    email,
    name: firebaseUser.displayName || email || "Google User",
    role: getRoleForEmail(email),
  };
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser?.email) {
        setUser(mapFirebaseUserToUser(firebaseUser));
      } else {
        setUser(null);
      }
      setIsAuthReady(true);
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    const found = MOCK_USERS.find(
      (u) => u.email === email && u.password === password && u.role === role
    );
    if (found) {
      setUser({ id: found.id, email: found.email, name: found.name, role: found.role });
      return true;
    }
    return false;
  };

  const loginWithGoogle = async (requestedRole: UserRole = "client") => {
    const result = await signInWithPopup(auth, googleProvider);
    const email = result.user.email;

    if (!email) {
      await signOut(auth);
      throw new Error("Google account email is unavailable.");
    }

    const role = getRoleForEmail(email, requestedRole);
    setUser({
      id: result.user.uid,
      email,
      name: result.user.displayName || email,
      role,
    });
  };

  const logout = async () => {
    setUser(null);
    if (auth.currentUser) {
      await signOut(auth);
    }
  };

  const value = useMemo(
    () => ({ user, isAuthReady, login, loginWithGoogle, logout }),
    [user, isAuthReady]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
