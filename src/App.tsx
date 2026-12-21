import React from "react";
import { RouterProvider } from "react-router-dom";
import browserRouter from "./app/routes";

const App: React.FC = () => {
  return <RouterProvider router={browserRouter} />;
};

export default App;
