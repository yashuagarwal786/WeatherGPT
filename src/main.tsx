import React from "react";
import ReactDOM from "react-dom/client";
import { Navigate, RouterProvider, createBrowserRouter } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { LandingPage } from "./pages/LandingPage";
import { PlaceholderPage } from "./pages/PlaceholderPage";
import { ToastProvider } from "./components/ui/Toast";
import "./styles/index.css";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "dashboard",
        element: <PlaceholderPage section="Dashboard" tone="Command center foundation" />,
      },
      {
        path: "assistant",
        element: <PlaceholderPage section="Assistant" tone="Conversation workspace shell" />,
      },
      {
        path: "forecast",
        element: <PlaceholderPage section="Forecast" tone="Forecast canvas placeholder" />,
      },
      {
        path: "map",
        element: <PlaceholderPage section="Map" tone="Spatial intelligence placeholder" />,
      },
      {
        path: "alerts",
        element: <PlaceholderPage section="Alerts" tone="Signal monitoring placeholder" />,
      },
      {
        path: "climate",
        element: <PlaceholderPage section="Climate" tone="Climate analytics placeholder" />,
      },
      {
        path: "agriculture",
        element: <PlaceholderPage section="Agriculture" tone="Field intelligence placeholder" />,
      },
      {
        path: "settings",
        element: <PlaceholderPage section="Settings" tone="Workspace preferences placeholder" />,
      },
      { path: "*", element: <Navigate to="/dashboard" replace /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ToastProvider>
      <RouterProvider router={routes} />
    </ToastProvider>
  </React.StrictMode>,
);