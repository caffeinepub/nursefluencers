import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { NursembleBanner } from "./components/NursembleBanner";
import { DirectoryPage } from "./pages/DirectoryPage";
import { HomePage } from "./pages/HomePage";
import { ListProfilePage } from "./pages/ListProfilePage";

// Root layout
function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col font-jakarta">
      <NursembleBanner />
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
      <Toaster />
    </div>
  );
}

// Routes
const rootRoute = createRootRoute({ component: RootLayout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const directoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/directory",
  validateSearch: (search: Record<string, unknown>): { platform?: string } => ({
    platform: typeof search.platform === "string" ? search.platform : undefined,
  }),
  component: DirectoryPage,
});

const listRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/list",
  component: ListProfilePage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  directoryRoute,
  listRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
