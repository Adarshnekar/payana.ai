import {
  Outlet,
  Link,
  createRootRoute,
  HeadContent,
  Scripts,
  useLocation,
  useRouter,
} from "@tanstack/react-router";
import { useEffect } from "react";
import { Navbar } from "../components/Navbar";
import { AuthProvider, useAuth } from "../lib/auth";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "payana.ai — AI-Powered Transit for Bengaluru" },
      {
        name: "description",
        content:
          "Real-time BMTC bus tracking, crowd insights, and smart route decisions for Bengaluru commuters.",
      },
      { property: "og:title", content: "payana.ai — AI-Powered Transit" },
      {
        property: "og:description",
        content: "Real-time BMTC bus tracking and smart route decisions for Bengaluru.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <AuthProvider>
      <AuthGuard />
    </AuthProvider>
  );
}

function AuthGuard() {
  const location = useLocation();
  const router = useRouter();
  const { user, loading } = useAuth();
  const isSignIn = location.pathname === "/signin";

  useEffect(() => {
    if (!loading && !user && !isSignIn) {
      router.navigate({ to: "/signin", replace: true });
    }
  }, [loading, user, isSignIn, router]);

  /* show a minimal loader while Firebase resolves auth state */
  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#090d18",
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            border: "3px solid rgba(79,70,229,.2)",
            borderTopColor: "#4F46E5",
            borderRadius: "50%",
            animation: "spin .7s linear infinite",
          }}
        />
      </div>
    );
  }

  return (
    <>
      {!isSignIn && user && <Navbar />}
      <Outlet />
    </>
  );
}

