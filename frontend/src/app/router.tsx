
import {
  createBrowserRouter,
  Navigate,
} from "react-router";

import PlaceholderPage from "@/pages/PlaceholderPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: "/dashboard",
    element: (
      <PlaceholderPage
        title="Dashboard"
        description="Your Wasl workspace overview."
      />
    ),
  },
  {
    path: "/projects",
    element: (
      <PlaceholderPage
        title="Projects"
        description="Manage your solution design projects."
      />
    ),
  },
  {
    path: "/requirements",
    element: (
      <PlaceholderPage
        title="Requirements"
        description="Capture and manage project requirements."
      />
    ),
  },
  {
    path: "/architecture",
    element: (
      <PlaceholderPage
        title="Architecture"
        description="Design and manage solution architecture."
      />
    ),
  },
  {
    path: "/security",
    element: (
      <PlaceholderPage
        title="Security"
        description="Review solution security."
      />
    ),
  },
  {
    path: "/costing",
    element: (
      <PlaceholderPage
        title="Costing"
        description="Estimate solution costs."
      />
    ),
  },
  {
    path: "/documents",
    element: (
      <PlaceholderPage
        title="Documents"
        description="Manage architecture deliverables."
      />
    ),
  },
  {
    path: "/settings",
    element: (
      <PlaceholderPage
        title="Settings"
        description="Configure your workspace."
      />
    ),
  },
  {
    path: "*",
    element: (
      <PlaceholderPage
        title="Page not found"
        description="The requested page does not exist."
      />
    ),
  },
]);

export default router;

