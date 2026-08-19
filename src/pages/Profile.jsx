import React from "react";
import EditProfile from "../component/EditProfile";
import { useSelector } from "react-redux";

const Profile = () => {
  const user = useSelector((store) => store.user);

  return <EditProfile user={user} />;
};

export default Profile;
