
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getContacts, deleteContact } from "../services/api";
import ContactCard from "../components/ContactCard";

function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const contactsPerPage = 5;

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

  // Reset page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // Delete contact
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

  // Search contacts by name or email
  const filteredContacts = contacts.filter((contact) => {
    const search = searchTerm.toLowerCase();

    return (
      (contact.name || "").toLowerCase().includes(search) ||
      (contact.email || "").toLowerCase().includes(search)
    );
  });

  // Pagination calculation
  const totalPages = Math.ceil(
    filteredContacts.length / contactsPerPage
  );

  const startIndex = (currentPage - 1) * contactsPerPage;
  const endIndex = startIndex + contactsPerPage;

  const currentContacts = filteredContacts.slice(
    startIndex,
    endIndex
  );

  return (
    <div className="dashboard">
      <h1>My Contacts</h1>
      <p>Manage your study partners and contacts.</p>

      <Link to="/contacts/new" className="add-task-link">
        + Add New Contact
      </Link>

      {/* Search input */}
      <div className="contact-controls">
        <input
          type="text"
          placeholder="Search contacts by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading && <p>Loading contacts...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && contacts.length === 0 && (
        <p>No contacts found. Add your first contact!</p>
      )}

      {!loading && !error && contacts.length > 0 && (
        <>
          <p>
            Showing {filteredContacts.length} of {contacts.length} contacts
          </p>

          {filteredContacts.length === 0 ? (
            <p>No matching contacts found.</p>
          ) : (
            <>
              <div className="contact-list">
                {currentContacts.map((contact) => (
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

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    onClick={() =>
                      setCurrentPage((page) => page - 1)
                    }
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>

                  <span>
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    onClick={() =>
                      setCurrentPage((page) => page + 1)
                    }
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default Contacts;
