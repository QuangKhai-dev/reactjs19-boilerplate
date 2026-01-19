/**
 * Route Paths Constants
 * Centralized route path definitions to avoid typos and make refactoring easier
 *
 * Add your application routes here
 */

export const ROUTE_PATHS = {
  // Public routes
  HOME: "/",

  // Auth routes
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    // Add more auth routes
    // FORGOT_PASSWORD: "/auth/forgot-password",
    // RESET_PASSWORD: "/auth/reset-password",
  },

  // App routes (protected)
  APP: {
    ROOT: "/app",
    // Add your protected routes here
    // DASHBOARD: "/app/dashboard",
    // PROFILE: "/app/profile",
    // SETTINGS: "/app/settings",

    // Example nested routes
    // USERS: {
    //   LIST: "/app/users",
    //   DETAIL: (id: string) => `/app/users/${id}`,
    //   CREATE: "/app/users/create",
    //   EDIT: (id: string) => `/app/users/${id}/edit`,
    // },
  },

  // Error routes
  NOT_FOUND: "*",
} as const;

/**
 * Usage example:
 *
 * // In components
 * import { ROUTE_PATHS } from '@/routes/routePaths';
 * import { useNavigate } from 'react-router-dom';
 *
 * function MyComponent() {
 *   const navigate = useNavigate();
 *
 *   const goToLogin = () => {
 *     navigate(ROUTE_PATHS.AUTH.LOGIN);
 *   };
 *
 *   const goToUserDetail = (userId: string) => {
 *     navigate(ROUTE_PATHS.APP.USERS.DETAIL(userId));
 *   };
 *
 *   return (
 *     <div>
 *       <Link to={ROUTE_PATHS.HOME}>Home</Link>
 *       <Link to={ROUTE_PATHS.APP.DASHBOARD}>Dashboard</Link>
 *     </div>
 *   );
 * }
 */
