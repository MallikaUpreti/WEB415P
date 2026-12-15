
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createContact } from "../services/api";

function AddContact() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    // Required field validation
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    // Name validation
    if (name.trim().length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // Phone validation: 7 to 15 digits, optionally starting with +
    const phonePattern = /^\+?\d{7,15}$/;

    if (!phonePattern.test(phone.trim())) {
      setError("Phone must contain 7 to 15 digits, optionally starting with +.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await createContact({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim()
      });

      navigate("/contacts");
    } catch (err) {
      setError(err.message || "Failed to create contact. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="dashboard">
      <h1>Add New Contact</h1>
      <p>Add your study partners and friends.</p>

      <form onSubmit={handleSubmit} className="task-form">
        <div>
          <label htmlFor="contact-name">Full Name</label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setError("");
            }}
            placeholder="Enter full name"
            maxLength={100}
            required
          />
        </div>

        <div>
          <label htmlFor="contact-email">Email Address</label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError("");
            }}
            placeholder="Enter email address"
            required
          />
        </div>

        <div>
          <label htmlFor="contact-phone">Phone Number</label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value);
              setError("");
            }}
            placeholder="Enter phone number"
            required
          />
        </div>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Add Contact"}
        </button>
      </form>
    </div>
  );
}

export default AddContact;
