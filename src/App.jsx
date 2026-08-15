import React from "react";
import Navbar from "./component/Navbar";
import { createBrowserRouter, Outlet } from "react-router-dom";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Footer from "./component/Footer";

const Body = () => {
  return (
    <div>
      <Navbar />
      <Outlet />
      {/* <Footer /> */}
    </div>
  );
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Body />,
    children: [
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
