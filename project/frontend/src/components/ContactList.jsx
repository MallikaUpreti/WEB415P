
import { useState, useEffect } from "react";
import { getContacts } from "../services/api";
import ContactCard from "./ContactCard";

function ContactList() {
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

  if (loading) return <p>Loading contacts...</p>;

  if (error) return <p>{error}</p>;

  if (contacts.length === 0) {
    return <p>No contacts found. Add your first contact!</p>;
  }

  return (
    <div className="contact-list">
      {contacts.map((contact) => (
        <ContactCard
          key={contact._id}
          id={contact._id}
          name={contact.name}
          email={contact.email}
          phone={contact.phone}
        />
      ))}
    </div>
  );
}

export default ContactList;
