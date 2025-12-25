import { Link } from "react-router-dom";

function Dashboard() {
  // Get user info from localStorage
  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "User",
    email: "",
  };

  return (
    <div className="auth-card">
      <h3>🎉 Profile</h3>
      <p style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <span role="img" aria-label="check">✅</span> Successfully Logged In
      </p>

      <div className="form-group">
        <label className="form-label">Full Name</label>
        <input className="form-control" type="text" value={user.name} readOnly />
      </div>

      <div className="form-group">
        <label className="form-label">Email</label>
        <input className="form-control" type="email" value={user.email} readOnly />
      </div>

      <div className="mt-4">
        <Link to="/change-password" className="btn btn-primary me-2">
          Change Password
        </Link>
        <Link
          to="/"
          className="btn btn-danger"
          onClick={() => localStorage.removeItem("user")}
        >
          Logout
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
