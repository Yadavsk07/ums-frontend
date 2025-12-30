import { useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const updateProfile = async () => {
    await api.put("/users/profile", { fullName, email });
    alert("Profile updated successfully");
  };

  const changePassword = async () => {
    await api.put("/users/password", {
      oldPassword,
      newPassword
    });
    alert("Password changed successfully");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">
          Profile Information
        </h2>

        <div className="space-y-4">
          <div>
            <label className="label">Full Name</label>
            <input
              className="input"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div>
            <label className="label">Email</label>
            <input
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button
            onClick={updateProfile}
            className="btn-primary"
          >
            Save Changes
          </button>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">
          Change Password
        </h2>

        <div className="space-y-4">
          <input
            type="password"
            placeholder="Old Password"
            className="input"
            onChange={(e) => setOldPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="New Password"
            className="input"
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <button
            onClick={changePassword}
            className="btn-secondary"
          >
            Update Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
