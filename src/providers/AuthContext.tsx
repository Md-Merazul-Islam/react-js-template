import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import client from "@/api/client";
import {
  login as loginApi,
  register as registerApi,
  verifyOTP as verifyOTPApi,
} from "@/services/auth.service";
import { Spinner } from "@/components/ui/spinner";

/* ================= TYPES ================= */

interface User {
  id: number;
  full_name: string;
  email: string;
  role: string;
  phone_number: string;
  photo: string;
}

interface RegisterPayload {
  full_name: string;
  email: string;
  phone_number: string;
  password: string;
  role: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  login: (identifier: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  verifyOTP: (email: string, otp: string) => Promise<void>;
}


/* ================= CONTEXT ================= */

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/* ================= PROVIDER ================= */

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  /* ---------- CHECK AUTH ON APP LOAD ---------- */
  useEffect(() => {
    const fetchMe = async () => {
      try {
        const res = await client.get("/auth/profile/");
        setUser(res.data.data);
        setIsAuthenticated(true);
      } catch {
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    fetchMe();
  }, []);

  /* ---------- LOGIN ---------- */
  const login = async (identifier: string, password: string) => {
    const { access } = await loginApi({ identifier, password });
    localStorage.setItem("accessToken", access);
    const res = await client.get("/auth/profile/");
    setUser(res.data.data);
    setIsAuthenticated(true);
  };

  /* ---------- LOGOUT ---------- */
  const logout = async () => {
    await client.post("/auth/logout/");
    localStorage.removeItem("accessToken");
    setUser(null);
    setIsAuthenticated(false);
  };

  /* ---------- REGISTER ---------- */
  const register = async (payload: RegisterPayload) => {
    const res = await registerApi(payload);
    if (!res.success) throw new Error(res.message);
  };

  /* ---------- OTP VERIFY ---------- */
  const verifyOTP = async (email: string, otp: string) => {
    const res = await verifyOTPApi({ email, otp });
    if (!res.success) throw new Error(res.message);
  };

  if (loading) return <Spinner />;

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        loading,
        login,
        logout,
        register,
        verifyOTP,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/* ================= HOOK ================= */

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
