import { useNavigate } from "react-router-dom";

import { Button } from "@/components/atoms/button";
import { ROUTE_PATHS } from "@/routes/routePaths";

/**
 * NotFoundPage Component
 * 404 error page for invalid routes
 */
function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary">404</h1>
        <h2 className="mt-4 text-3xl font-semibold">Page Not Found</h2>
        <p className="mt-2 text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Button onClick={() => navigate(-1)} variant="outline">
            Go Back
          </Button>
          <Button onClick={() => navigate(ROUTE_PATHS.HOME)}>
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
