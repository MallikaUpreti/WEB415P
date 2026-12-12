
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
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchContact() {
      try {
        const contact = await getContactById(id);

        setName(contact.name);
        setEmail(contact.email);
        setPhone(contact.phone);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchContact();
  }, [id]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setError("");

      await updateContact(id, {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim()
      });

      navigate("/contacts");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p>Loading contact...</p>;

  return (
    <div className="dashboard">
      <h1>Edit Contact</h1>
      <p>Update your contact information.</p>

      <form onSubmit={handleSubmit} className="task-form">
        <div>
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div>
          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div>
          <label>Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        <button type="submit">Update Contact</button>
      </form>
    </div>
  );
}

export default EditContact;
