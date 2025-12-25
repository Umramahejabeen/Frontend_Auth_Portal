import React, { useState } from "react";

const ContactNumber = () => {
  const [contact, setContact] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Contact Number submitted: ${contact}`);
    setContact(""); // clear the input
  };

  return (
    <div className="auth-card">
      <h3>Enter Your Contact Number</h3>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="contact">Contact Number</label>
          <input
            id="contact"
            className="form-control"
            type="tel"
            placeholder="Enter your contact number"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
          />
        </div>

        <button className="btn btn-primary" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default ContactNumber;
