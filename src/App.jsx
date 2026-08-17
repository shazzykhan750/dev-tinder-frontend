import React from "react";

import { createBrowserRouter, Outlet } from "react-router-dom";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Footer from "./component/Footer";
import Feed from "./pages/Feed";
import Body from "./component/Body";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Body />,
    children: [
      {
        path: "/",
        element: <Feed />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
    ],
  },
]);

const App = () => {
  return <Body />;
};

export default App;
