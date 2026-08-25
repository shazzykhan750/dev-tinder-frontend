import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/slices/feedSlice";
import UserCard from "../component/UserCard";

const Feed = () => {
  const dispatch = useDispatch();
  const feedData = useSelector((store) => store.feed);

  const fetchFeedData = async () => {
    try {
      const res = await fetch(BASE_URL + "/user/feed?page=1", {
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      dispatch(addFeed(data));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchFeedData();
  }, []);

  if (!feedData || feedData.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <h2 className="text-2xl font-bold">No more users available</h2>
      </div>
    );
  }

  return (
    <div className="flex justify-center my-10">
      <UserCard user={feedData[0]} />
    </div>
  );
};

export default Feed;
