import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/slices/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [email, setEmail] = useState("shahbazkhan@gmail.com");
  const [password, setPassword] = useState("Shahbaz123@");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(BASE_URL + "/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          emailId: email.trim(),
          password,
        }),
      });

      const data = await response.json();
      console.log(data);

      if (!response.ok) {
        throw new Error(data.error || data.message || "Login failed");
      }

      dispatch(addUser(data.user));

      navigate("/feed", { replace: true });
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleSubmit}>
        <fieldset
          disabled={loading}
          className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
        >
          <h2 className="font-bold text-2xl">Login</h2>

          {/* Email */}
          <label className="label">Email</label>

          <input
            type="email"
            className="input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />

          {/* Password */}
          <label className="label">Password</label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className="input w-full pr-10"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {error && <p className="text-error text-sm mt-2">{error}</p>}

          <button type="submit" className="btn btn-neutral mt-4">
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Signup Navigation */}
          <p className="text-center text-sm mt-3">
            New to DevTinder?{" "}
            <button
              type="button"
              className="font-bold underline"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </button>
          </p>
        </fieldset>
      </form>
    </div>
  );
};

export default Login;
