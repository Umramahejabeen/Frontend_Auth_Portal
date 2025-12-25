import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (Object.values(form).includes("")) {
      setError("All fields are required");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:5000/api/register", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password
      });

      setSuccess(res.data.message);

    } catch (err) {
      if (err.response) setError(err.response.data.message);
      else setError("Something went wrong");
    }
  };

  return (
    <div className="auth-card">
      <h3>Register</h3>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Full Name</label>
          <input
            className="form-control"
            name="name"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            className="form-control"
            name="email"
            type="email"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Contact Number</label>
          <input
            className="form-control"
            name="phone"
            type="tel"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            className="form-control"
            name="password"
            type="password"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Confirm Password</label>
          <input
            className="form-control"
            name="confirmPassword"
            type="password"
            onChange={handleChange}
            required
          />
        </div>

        <button className="btn btn-success" type="submit">
          Register
        </button>
      </form>

      <div className="auth-links">
        <Link to="/">Already have an account?</Link>
      </div>
    </div>
  );
}

export default Register;

