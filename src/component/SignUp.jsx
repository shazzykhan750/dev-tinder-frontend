import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const SignUp = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [about, setAbout] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(BASE_URL + "/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          emailId: emailId.trim(),
          password,
          age: Number(age),
          gender,
          photoUrl: photoUrl.trim(),
          about: about.trim(),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.error || data?.message || "Signup failed");
      }

      // Signup successful
      navigate("/profile");
    } catch (err) {
      console.error("Signup error:", err);

      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-10">
      <form onSubmit={handleSubmit}>
        <fieldset
          disabled={loading}
          className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
        >
          <h2 className="font-bold text-2xl">Create Account</h2>

          {/* First Name */}
          <label className="label">First Name</label>

          <input
            type="text"
            className="input"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />

          {/* Last Name */}
          <label className="label">Last Name</label>

          <input
            type="text"
            className="input"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />

          {/* Email */}
          <label className="label">Email</label>

          <input
            type="email"
            className="input"
            placeholder="Email"
            value={emailId}
            onChange={(e) => setEmailId(e.target.value)}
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
              autoComplete="new-password"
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

          {/* Age */}
          <label className="label">Age</label>

          <input
            type="number"
            className="input"
            placeholder="Age"
            min="18"
            max="100"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />

          {/* Gender */}
          <label className="label">Gender</label>

          <select
            className="select"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            required
          >
            <option value="" disabled>
              Select Gender
            </option>

            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>

          {/* Photo URL */}
          <label className="label">Photo URL</label>

          <input
            type="url"
            className="input"
            placeholder="https://example.com/photo.jpg"
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
          />

          {/* About */}
          <label className="label">About</label>

          <textarea
            className="textarea"
            placeholder="Tell something about yourself..."
            rows="3"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
          />

          {error && <p className="text-error text-sm mt-2">{error}</p>}

          <button type="submit" className="btn btn-neutral mt-4">
            {loading ? "Creating Account..." : "Sign Up"}
          </button>

          {/* Login Navigation */}
          <p className="text-center text-sm mt-3">
            Already have an account?{" "}
            <button
              type="button"
              className="font-bold underline"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </p>
        </fieldset>
      </form>
    </div>
  );
};

export default SignUp;
