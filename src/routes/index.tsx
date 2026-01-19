import HomePage from "@/pages/HomePage";
import NotFoundPage from "@/pages/NotFoundPage";
import { RouteObject } from "react-router-dom";



/**
 * Application Routes Configuration
 * Using React Router v7 RouteObject format
 *
 * Add your routes here:
 * - Public routes: Add to MainLayout children
 * - Auth routes: Add to AuthLayout children
 * - Protected routes: Add to /app children with ProtectedRoute wrapper
 */

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <HomePage />,
  },
 
  {
    path: "*",
    element: <NotFoundPage />,
  },
];

/**
 * Usage in App.tsx:
 *
 * import { useRoutes } from 'react-router-dom';
 * import { routes } from './routes';
 *
 * function App() {
 *   const element = useRoutes(routes);
 *   return element;
 * }
 */
