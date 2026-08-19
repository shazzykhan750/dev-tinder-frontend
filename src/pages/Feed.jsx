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
        throw new Error("Something went wrong");
      }

      dispatch(addFeed(data));
      console.log(data, "feed data");
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchFeedData();
  }, []);

  return (
    <div>
      {feedData && (
        <div className="flex justify-center my-10">
          <UserCard user={feedData[0]} />
        </div>
      )}
    </div>
  );
};

export default Feed;
