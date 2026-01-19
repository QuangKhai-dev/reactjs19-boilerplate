import { BrowserRouter, useRoutes } from "react-router-dom";

import { ReactQueryProvider } from "./providers/ReactQueryProvider";
import { routes } from "./routes";

/**
 * AppRoutes Component
 * Handles all application routing using useRoutes hook
 */
function AppRoutes() {
  const element = useRoutes(routes);
  return element;
}

/**
 * App Component
 * Main application component with providers and routing
 */
function App() {
  return (
    <ReactQueryProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ReactQueryProvider>
  );
}

export default App;
