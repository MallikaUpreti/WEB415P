
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getContactById, updateContact } from "../services/api";

function EditContact() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch existing contact
  useEffect(() => {
    async function fetchContact() {
      try {
        setLoading(true);
        setError("");

        const contact = await getContactById(id);

        setName(contact.name || "");
        setEmail(contact.email || "");
        setPhone(contact.phone || "");
      } catch (err) {
        setError(err.message || "Failed to load contact.");
      } finally {
        setLoading(false);
      }
    }

    fetchContact();
  }, [id]);

  // Update contact
  async function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (name.trim().length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const phonePattern = /^\+?\d{7,15}$/;

    if (!phonePattern.test(phone.trim())) {
      setError(
        "Phone must contain 7 to 15 digits, optionally starting with +."
      );
      return;
    }

    try {
      setSaving(true);
      setError("");

      await updateContact(id, {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim()
      });

      navigate("/contacts");
    } catch (err) {
      setError(err.message || "Failed to update contact. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="dashboard">
        <p>Loading contact...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h1>Edit Contact</h1>
      <p>Update your contact information.</p>

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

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
            required
          />
        </div>

        <button type="submit" disabled={saving}>
          {saving ? "Updating..." : "Update Contact"}
        </button>
      </form>
    </div>
  );
}

export default EditContact;
