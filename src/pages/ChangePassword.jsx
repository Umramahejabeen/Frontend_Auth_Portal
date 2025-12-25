import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function ChangePassword() {
  const [email, setEmail] = useState(""); // The logged-in user's email
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError(""); setMessage("");

    if (!email || !oldPassword || !newPassword || !confirmPassword) {
      setError("All fields are required");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New password and confirm password must match");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:5000/api/change-password", {
        email,
        old_password: oldPassword,
        new_password: newPassword
      });
      if (res.status === 200) {
        setMessage(res.data.message);
        setOldPassword(""); setNewPassword(""); setConfirmPassword("");
        setTimeout(() => navigate("/"), 1500); // Redirect to login
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="auth-card">
      <h3>Change Password</h3>

      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <form onSubmit={handleChangePassword}>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Current Password</label>
          <input
            type="password"
            className="form-control"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>New Password</label>
          <input
            type="password"
            className="form-control"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Confirm New Password</label>
          <input
            type="password"
            className="form-control"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <button className="btn btn-dark" type="submit">
          Update Password
        </button>
      </form>

      <div className="auth-links mt-3">
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    </div>
  );
}

export default ChangePassword;
