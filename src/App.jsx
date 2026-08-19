import React from "react";
import { createBrowserRouter } from "react-router-dom";

import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Feed from "./pages/Feed";
import Body from "./component/Body";
import ProtectedRoute from "./component/ProtectedRoute";
import Connection from "./pages/Connection";
import Request from "./pages/Request";

export const router = createBrowserRouter([
  // Public route
  {
    path: "/login",
    element: <Login />,
  },

  // Protected routes
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <Body />,
        children: [
          {
            path: "/feed",
            element: <Feed />,
          },
          {
            path: "/request",
            element: <Request />,
          },
          {
            path: "/connection",
            element: <Connection />,
          },
          {
            path: "/profile",
            element: <Profile />,
          },
        ],
      },
    ],
  },
]);

const App = () => {
  return null;
};

export default App;
