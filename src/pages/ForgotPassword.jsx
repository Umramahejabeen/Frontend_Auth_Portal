import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError(""); setMessage("");

    if (!email) {
      setError("Email is required");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:5000/api/forgot-password", { email });
      if (res.status === 200) {
        setSent(true);
        setMessage("OTP sent to your email. Please check inbox.");
      }
    } catch (err) {
      setError("Error sending OTP. Make sure email exists and backend is running.");
    }
  };

  // Reset password after OTP
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError(""); setMessage("");

    if (!otp || otp.length !== 6) {
      setError("Enter valid 6-digit OTP");
      return;
    }
    if (!newPassword || !confirmPassword) {
      setError("Enter new password and confirm password");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:5000/api/reset-password", {
        email,
        otp,
        new_password: newPassword
      });
      if (res.status === 200) {
        setMessage(res.data.message);
        setTimeout(() => navigate("/"), 1500); // Redirect to login
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error resetting password");
    }
  };

  return (
    <div className="auth-card">
      <h3>{sent ? "Reset Password" : "Forgot Password"}</h3>

      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      {sent ? (
        <form onSubmit={handleResetPassword}>
          <div className="form-group">
            <label>Enter OTP</label>
            <input
              type="text"
              className="form-control"
              maxLength="6"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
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

          <button className="btn btn-success" type="submit">
            Reset Password
          </button>
        </form>
      ) : (
        <form onSubmit={handleSendOtp}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button className="btn btn-warning" type="submit">Send OTP</button>
        </form>
      )}

      <div className="auth-links mt-3">
        <Link to="/">Back to Login</Link>
      </div>
    </div>
  );
}

export default ForgotPassword;
