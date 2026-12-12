import ContactCard from "./ContactCard";

function ContactList() {
  const contacts = [
    {
      id: 1,
      name: "Hari Sharma",
      email: "hari@gmail.com",
      phone: "9841234567"
    },
    {
      id: 2,
      name: "Sita Rai",
      email: "sita@gmail.com",
      phone: "9801234567"
    },
    {
      id: 3,
      name: "Ram Thapa",
      email: "ram@gmail.com",
      phone: "9812345678"
    }
  ];

  return (
    <div className="contact-list">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          name={contact.name}
          email={contact.email}
          phone={contact.phone}
        />
      ))}
    </div>
  );
}

export default ContactList;