import { useAuth } from "@/providers/AuthContext";

export const useAuthGuard = () => {
  const { isAuthenticated, user, loading } = useAuth();

  return {
    isAuthenticated,
    user,
    loading,
  };
};
