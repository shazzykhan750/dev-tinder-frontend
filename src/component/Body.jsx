import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/slices/userSlice";
import Navbar from "../component/Navbar";
import { Outlet } from "react-router-dom";

const Body = () => {
  const dispatch = useDispatch();
  const fetchUserProfile = async () => {
    try {
      const response = await fetch(BASE_URL + "/profile/view", {
        credentials: "include",
      });
      const data = await response.json();
      console.log(data);
      dispatch(addUser(data));
    } catch (err) {
      console.log(err.message);
    }
  };
  useEffect(() => {
    fetchUserProfile();
  });
  return (
    <div>
      <Navbar />
      <Outlet />
      {/* <Footer /> */}
    </div>
  );
};
export default Body;
