
import { Link } from "react-router-dom";

function ContactCard({ id, name, email, phone, onDelete }) {
  return (
    <div className="contact-card">
      <div className="contact-avatar">
        {name.charAt(0).toUpperCase()}
      </div>

      <div className="contact-details">
        <h3>{name}</h3>
        <p>✉️ {email}</p>
        <p>📞 {phone}</p>

        <div className="contact-actions">
          <Link
            to={`/contacts/edit/${id}`}
            className="edit-task-link"
          >
            Edit Contact
          </Link>

          <button
            type="button"
            onClick={() => onDelete(id)}
            className="delete-task-button"
          >
            Delete Contact
          </button>
        </div>
      </div>
    </div>
  );
}

export default ContactCard;
