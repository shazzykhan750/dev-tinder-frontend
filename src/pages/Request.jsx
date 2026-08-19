import React, { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";

const Request = () => {
  const [requestedUsers, setRequestedUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRequestedUser = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(BASE_URL + "/user/request/received", {
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setRequestedUsers(data);
    } catch (err) {
      console.log(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRequest = async (requestId, status) => {
    try {
      const res = await fetch(
        BASE_URL + `/request/review/${status}/${requestId}`,
        {
          method: "POST",
          credentials: "include",
        },
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      console.log(data);

      // Refresh request list after accept/reject
      fetchRequestedUser();
    } catch (err) {
      console.log(err);
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchRequestedUser();
  }, []);

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-error text-lg">{error}</p>

          <button className="btn btn-neutral mt-4" onClick={fetchRequestedUser}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // No requests
  if (requestedUsers.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold">No Requests</h2>

          <p className="text-base-content/60 mt-2">
            You don't have any connection requests.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-10">
      <div className="max-w-2xl mx-auto">
        {/* Heading */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Connection Requests</h1>

          <p className="text-base-content/60 mt-1">
            People who want to connect with you
          </p>
        </div>

        {/* Request List */}
        <div className="space-y-3">
          {requestedUsers.map((request) => {
            const user = request.fromUserId;

            const defaultPhoto = `https://ui-avatars.com/api/?name=${encodeURIComponent(
              `${user.firstName} ${user.lastName}`,
            )}`;

            return (
              <div
                key={request._id}
                className="flex items-center gap-4 p-4 bg-base-200 rounded-xl border border-base-300"
              >
                {/* Profile Image */}
                <div className="avatar">
                  <div className="w-16 rounded-full">
                    <img
                      src={user.photoUrl || defaultPhoto}
                      alt={`${user.firstName} ${user.lastName}`}
                    />
                  </div>
                </div>

                {/* User Details */}
                <div className="flex-1 min-w-0">
                  <h2 className="font-bold text-lg">
                    {user.firstName} {user.lastName}
                    {user.age && (
                      <span className="font-normal ml-2">{user.age}</span>
                    )}
                  </h2>

                  <p className="text-sm text-base-content/60 capitalize">
                    {user.gender}
                  </p>

                  <p className="text-sm mt-1 truncate">
                    {user.aboutMe || "Hey! I am using DevTinder."}
                  </p>
                </div>

                {/* Accept / Reject */}
                <div className="flex gap-2">
                  {/* Accept */}
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => handleRequest(request._id, "accepted")}
                  >
                    Accept
                  </button>

                  {/* Reject */}
                  <button
                    className="btn btn-error btn-outline btn-sm"
                    onClick={() => handleRequest(request._id, "rejected")}
                  >
                    Reject
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Request;
