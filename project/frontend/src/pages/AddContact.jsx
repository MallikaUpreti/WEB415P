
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

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in all fields.");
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
      setError(err.message);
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
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter full name"
            required
          />
        </div>

        <div>
          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter email address"
            required
          />
        </div>

        <div>
          <label>Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="Enter phone number"
            required
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Add Contact"}
        </button>
      </form>
    </div>
  );
}

export default AddContact;
