import React from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeFeedUser } from "../utils/slices/feedSlice";

const DEFAULT_IMAGE =
  "https://t3.ftcdn.net/jpg/07/24/59/76/360_F_724597608_pmo5BsVumFcFyHJKlASG2Y2KpkkfiYUU.jpg";

const UserCard = ({ user, showActions = true }) => {
  const { _id, firstName, lastName, age, gender, photoUrl, aboutMe } = user;

  const dispatch = useDispatch();

  const handleSendRequest = async (status, userId) => {
    try {
      const res = await fetch(
        BASE_URL + "/request/send/" + status + "/" + userId,
        {
          method: "POST",
          credentials: "include",
        },
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      dispatch(removeFeedUser(userId));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="card bg-base-100 w-96 shadow-sm my-10">
      <figure>
        <img src={photoUrl || DEFAULT_IMAGE} alt={`${firstName} ${lastName}`} />
      </figure>

      <div className="card-body">
        <h2 className="card-title">
          {firstName} {lastName}
        </h2>

        <p>{age && gender ? `${age}, ${gender}` : "Not preferred"}</p>

        <p>{aboutMe || "I am a new user"}</p>

        {/* Only show buttons when showActions is true */}
        {showActions && (
          <div className="card-actions justify-end">
            <button
              className="btn btn-primary"
              onClick={() => handleSendRequest("ignored", _id)}
            >
              Ignore
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => handleSendRequest("interested", _id)}
            >
              Interested
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserCard;
