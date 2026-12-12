
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getContacts, deleteContact } from "../services/api";
import ContactCard from "../components/ContactCard";

function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchContacts() {
      try {
        const data = await getContacts();
        setContacts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchContacts();
  }, []);

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this contact?"
    );

    if (!confirmed) return;

    try {
      await deleteContact(id);

      setContacts((previousContacts) =>
        previousContacts.filter((contact) => contact._id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="dashboard">
      <h1>My Contacts</h1>
      <p>Manage your study partners and contacts.</p>

      <Link to="/contacts/new" className="add-task-link">
        + Add New Contact
      </Link>

      {loading && <p>Loading contacts...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && contacts.length === 0 && (
        <p>No contacts found. Add your first contact!</p>
      )}

      {!loading && !error && (
        <div className="contact-list">
          {contacts.map((contact) => (
            <ContactCard
              key={contact._id}
              id={contact._id}
              name={contact.name}
              email={contact.email}
              phone={contact.phone}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Contacts;
