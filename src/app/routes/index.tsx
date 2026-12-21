import { createBrowserRouter, type RouteObject } from "react-router-dom";
import HomePage from "../../features/home/Index";
import ViewApplication from "../../features/home/components/view-application";
import Application from "../../features/home/components/application";
import Dashboard from "../../features/dashboard";

const routeObj: RouteObject[] = [
  {
    path: "/ApplyFlow",
    element: <HomePage />,
    children: [
      { path: "application", element: <ViewApplication /> },
      { path: "add-application", element: <Application /> },
      { path: "dashboard", element: <Dashboard /> },
    ],
  },
];

const browserRouter = createBrowserRouter(routeObj);
export default browserRouter;
