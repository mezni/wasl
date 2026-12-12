
import {
  createBrowserRouter,
  Navigate,
} from "react-router";

import AppLayout from "@/components/layout/AppLayout";
import PlaceholderPage from "@/pages/PlaceholderPage";

const pages = [
  {
    path: "dashboard",
    title: "Dashboard",
    description: "Your Wasl workspace overview.",
  },
  {
    path: "projects",
    title: "Projects",
    description: "Manage your solution design projects.",
  },
  {
    path: "requirements",
    title: "Requirements",
    description: "Capture and manage project requirements.",
  },
  {
    path: "architecture",
    title: "Architecture",
    description: "Design and manage solution architecture.",
  },
  {
    path: "security",
    title: "Security",
    description: "Review solution security.",
  },
  {
    path: "costing",
    title: "Costing",
    description: "Estimate solution costs.",
  },
  {
    path: "documents",
    title: "Documents",
    description: "Manage architecture deliverables.",
  },
  {
    path: "settings",
    title: "Settings",
    description: "Configure your workspace.",
  },
];

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      ...pages.map((page) => ({
        path: page.path,
        element: (
          <PlaceholderPage
            title={page.title}
            description={page.description}
          />
        ),
      })),
      {
        path: "*",
        element: (
          <PlaceholderPage
            title="Page not found"
            description="The requested page does not exist."
          />
        ),
      },
    ],
  },
]);

export default router;

