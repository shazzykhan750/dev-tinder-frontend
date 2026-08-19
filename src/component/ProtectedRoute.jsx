import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/slices/userSlice";
import { BASE_URL } from "../utils/constants";

const ProtectedRoute = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  const [checkingAuth, setCheckingAuth] = useState(!user);

  useEffect(() => {
    // Redux already has user
    if (user) {
      setCheckingAuth(false);
      return;
    }

    const checkAuthentication = async () => {
      try {
        const response = await fetch(BASE_URL + "/profile/view", {
          credentials: "include",
        });

        if (!response.ok) {
          if (response.status === 401) {
            setCheckingAuth(false);
            return;
          }

          throw new Error("Failed to verify authentication");
        }

        const data = await response.json();

        // /profile/view returns user directly
        dispatch(addUser(data));
      } catch (error) {
        console.error("Authentication check failed:", error);
      } finally {
        setCheckingAuth(false);
      }
    };

    checkAuthentication();
  }, [user, dispatch]);

  // Don't decide whether to redirect until auth check finishes
  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  // No Redux user AND profile API failed/returned 401
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
