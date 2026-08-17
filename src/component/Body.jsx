import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/slices/userSlice";
import Navbar from "../component/Navbar";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loggedinUser = useSelector((store) => store.user);

  const fetchUserProfile = async () => {
    if (loggedinUser) return;
    try {
      const response = await fetch(BASE_URL + "/profile/view", {
        credentials: "include",
      });
      const data = await response.json();
      console.log(data);
      dispatch(addUser(data));
    } catch (err) {
      if (err.status === 401) {
        navigate("/login");
      }
      console.log(err.message);
    }
  };
  useEffect(() => {
    fetchUserProfile();
  }, []);
  return (
    <div>
      <Navbar />
      <Outlet />
      {/* <Footer /> */}
    </div>
  );
};
export default Body;
