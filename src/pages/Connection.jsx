import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";
import { Link } from "react-router-dom";

const Connection = () => {
  const [connectionData, setConnectionData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchConnectionData = async () => {
    try {
      setLoading(true);

      const res = await fetch(BASE_URL + "/user/connection", {
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setConnectionData(data);
    } catch (err) {
      console.log(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConnectionData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-error">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-10">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Connections</h1>

        <p className="text-base-content/60 mb-6">
          People you are connected with
        </p>

        {connectionData.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-xl font-semibold">No connections yet</h2>

            <p className="text-base-content/60 mt-2">
              Start connecting with people to see them here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {connectionData.map((user) => {
              const defaultPhoto = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                `${user.firstName} ${user.lastName}`,
              )}`;

              return (
                <div
                  key={user._id}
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

                  {/* Message */}
                  <Link to={`/chat/${user._id}`}>
                    <button className="btn btn-primary btn-sm">Message</button>
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Connection;
