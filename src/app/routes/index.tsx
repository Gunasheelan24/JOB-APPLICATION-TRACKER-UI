import HomePage from "../../features/applications/Index";
import ViewApplication from "../../features/applications/components/view-application";
import Application from "../../features/applications/components/Application";
import Dashboard from "../../features/dashboard";
import Interviews from "../../features/Interviews/Index";
import Reminder from "../../features/reminder";
import { createBrowserRouter, type RouteObject } from "react-router-dom";
import Settings from "../../features/settings";

const routeObj: RouteObject[] = [
  {
    path: "/ApplyFlow",
    element: <HomePage />,
    children: [
      { path: "application", element: <ViewApplication /> },
      { path: "add-application", element: <Application /> },
      { path: "dashboard", element: <Dashboard /> },
      { path: "interview", element: <Interviews /> },
      { path: "reminder", element: <Reminder /> },
      { path: "settings", element: <Settings /> },
    ],
  },
];

const browserRouter = createBrowserRouter(routeObj);
export default browserRouter;
