import React, { useState } from "react";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/slices/userSlice";
import { useDispatch } from "react-redux";
import UserCard from "./UserCard";

const EditProfile = ({ user }) => {
  const dispatch = useDispatch();

  const [firstName, setFirstName] = useState(user.firstName || "");
  const [lastName, setLastName] = useState(user.lastName || "");
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl || "");
  const [age, setAge] = useState(user.age || "");
  const [gender, setGender] = useState(user.gender || "");
  const [aboutMe, setAboutMe] = useState(
    user.aboutMe || "I am a new Dev Tinder user",
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [toggle, setToggle] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const res = await fetch(BASE_URL + "/profile/edit", {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName,
          lastName,
          photoUrl,
          age,
          gender,
          aboutMe,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      // Update Redux with updated user
      dispatch(addUser(data.user));

      // Show success message
      setToggle(true);

      setTimeout(() => {
        setToggle(false);
      }, 3000);
    } catch (err) {
      console.log(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center gap-10 my-10">
      {/* ================= EDIT FORM ================= */}

      <form onSubmit={handleSubmit}>
        <fieldset
          disabled={loading}
          className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
        >
          <h2 className="font-bold text-2xl">Edit Profile</h2>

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

          {/* Photo URL */}
          <label className="label">Photo URL</label>

          <input
            type="url"
            className="input"
            placeholder="https://example.com/photo.jpg"
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
          />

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

          {/* About */}
          <label className="label">About</label>

          <textarea
            className="textarea"
            placeholder="Tell something about yourself..."
            value={aboutMe}
            onChange={(e) => setAboutMe(e.target.value)}
            rows="4"
            required
          />

          {/* Error */}
          {error && <p className="text-error text-sm mt-2">{error}</p>}

          {/* Submit */}
          <button type="submit" className="btn btn-neutral mt-4">
            {loading ? "Saving..." : "Save Profile"}
          </button>
        </fieldset>
      </form>

      {/* ================= LIVE PREVIEW ================= */}

      <UserCard
        user={{
          _id: user._id,
          firstName,
          lastName,
          photoUrl,
          age,
          gender,
          aboutMe,
        }}
        showActions={false}
      />

      {/* ================= SUCCESS TOAST ================= */}

      {toggle && (
        <div className="toast toast-top toast-center">
          <div className="alert alert-success">
            <span>Profile updated successfully</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditProfile;
