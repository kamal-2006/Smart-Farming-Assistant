import { createBrowserRouter } from "react-router";
import RootLayout from "./layouts/RootLayout";
import Dashboard from "./pages/Dashboard";
import Scanner from "./pages/Scanner";
import Market from "./pages/Market";
import Alerts from "./pages/Alerts";
import Assistant from "./pages/Assistant";
import Timeline from "./pages/Timeline";
import Profile from "./pages/Profile";
import Marketplace from "./pages/Marketplace";
import Weather from "./pages/Weather";
import Calculator from "./pages/Calculator";
import Journal from "./pages/Journal";
import { RouteErrorElement } from "./components/ErrorBoundary";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <RouteErrorElement />,
    children: [
      { index: true, Component: Dashboard },
      { path: "scanner", Component: Scanner },
      { path: "market", Component: Market },
      { path: "alerts", Component: Alerts },
      { path: "assistant", Component: Assistant },
      { path: "timeline", Component: Timeline },
      { path: "profile", Component: Profile },
      { path: "marketplace", Component: Marketplace },
      { path: "weather", Component: Weather },
      { path: "calculator", Component: Calculator },
      { path: "journal", Component: Journal },
    ],
  },
]);
