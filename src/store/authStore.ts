import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Auth Store - Example store for authentication
 * Uses zustand with persist middleware to save state to localStorage
 */

interface User {
  id: string;
  email: string;
  name: string;
  role?: string;
}

interface AuthState {
  // State
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Actions
  login: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      // Initial state
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      // Actions
      login: (user, token) =>
        set({
          user,
          token,
          isAuthenticated: true,
        }),

      logout: () =>
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        }),

      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        })),

      setLoading: (loading) =>
        set({
          isLoading: loading,
        }),
    }),
    {
      name: "auth-storage", // localStorage key
      // You can customize what to persist
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

/**
 * Usage example:
 *
 * // In a component
 * import { useAuthStore } from '@/store/authStore';
 *
 * function MyComponent() {
 *   const { user, login, logout } = useAuthStore();
 *
 *   const handleLogin = async () => {
 *     const response = await loginAPI(credentials);
 *     login(response.user, response.token);
 *   };
 *
 *   return (
 *     <div>
 *       {user ? (
 *         <div>
 *           <p>Welcome, {user.name}</p>
 *           <button onClick={logout}>Logout</button>
 *         </div>
 *       ) : (
 *         <button onClick={handleLogin}>Login</button>
 *       )}
 *     </div>
 *   );
 * }
 */
