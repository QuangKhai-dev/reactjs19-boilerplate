/**
 * HomePage Component
 * Example home page - customize for your application
 */
function HomePage() {
  return (
    <div className="container flex min-h-[calc(100vh-8rem)] items-center justify-center">
      <div className="text-center">
        <h1 className="mb-4 text-5xl font-bold text-primary">
          CRM Boilerplate
        </h1>
        <p className="mb-8 text-xl text-muted-foreground">
          React + TypeScript + Vite + Tailwind CSS + shadcn/ui
        </p>

        <div className="mx-auto max-w-2xl text-left">
          <div className="rounded-lg border bg-card p-8 shadow-lg">
            <h2 className="mb-4 text-2xl font-semibold">🚀 Quick Start</h2>

            <div className="space-y-4 text-sm">
              <div>
                <h3 className="mb-2 font-semibold text-primary">
                  ✅ What&apos;s Included
                </h3>
                <ul className="ml-4 space-y-1 text-muted-foreground">
                  <li>• 50 shadcn/ui components (Atomic Design)</li>
                  <li>• React Router DOM with protected routes</li>
                  <li>• Zustand state management</li>
                  <li>• React Query for data fetching</li>
                  <li>• Axios API service</li>
                  <li>• ESLint + Prettier + Husky</li>
                  <li>• TypeScript strict mode</li>
                  <li>• Dark mode support</li>
                </ul>
              </div>

              <div>
                <h3 className="mb-2 font-semibold text-primary">
                  📝 Next Steps
                </h3>
                <ul className="ml-4 space-y-1 text-muted-foreground">
                  <li>
                    • Create your pages in <code>src/pages/</code>
                  </li>
                  <li>
                    • Add routes in <code>src/routes/index.tsx</code>
                  </li>
                  <li>
                    • Create stores in <code>src/store/</code>
                  </li>
                  <li>
                    • Build components using <code>@/components/atoms</code>
                  </li>
                  <li>
                    • Configure API in <code>.env</code>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="mb-2 font-semibold text-primary">
                  📚 Documentation
                </h3>
                <ul className="ml-4 space-y-1 text-muted-foreground">
                  <li>• README.md - Project overview</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
