
const express = require("express");
const router = express.Router();

// Import validation middleware
const { validateContact } = require("../middleware/validate");

// Temporary contacts data
let contacts = [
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
  }
];

// Generate IDs for new contacts
let nextId = 3;

// GET all contacts
router.get("/", (req, res) => {
  res.json(contacts);
});

// GET a single contact
router.get("/:id", (req, res) => {
  const contact = contacts.find(
    c => c.id === Number(req.params.id)
  );

  if (!contact) {
    return res.status(404).json({
      message: "Contact not found"
    });
  }

  res.json(contact);
});

// POST - Create a new contact
router.post("/", validateContact, (req, res) => {
  const { name, email, phone } = req.body;

  const newContact = {
    id: nextId++,
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim()
  };

  contacts.push(newContact);

  res.status(201).json({
    message: "Contact created successfully",
    contact: newContact
  });
});

// PUT - Update a contact
router.put("/:id", validateContact, (req, res) => {
  const contact = contacts.find(
    c => c.id === Number(req.params.id)
  );

  if (!contact) {
    return res.status(404).json({
      message: "Contact not found"
    });
  }

  const { name, email, phone } = req.body;

  if (name !== undefined) {
    contact.name = name.trim();
  }

  if (email !== undefined) {
    contact.email = email.trim();
  }

  if (phone !== undefined) {
    contact.phone = phone.trim();
  }

  res.json({
    message: "Contact updated successfully",
    contact
  });
});

// DELETE - Remove a contact
router.delete("/:id", (req, res) => {
  const index = contacts.findIndex(
    c => c.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Contact not found"
    });
  }

  const deletedContact = contacts.splice(index, 1)[0];

  res.json({
    message: "Contact deleted successfully",
    contact: deletedContact
  });
});

module.exports = router;
