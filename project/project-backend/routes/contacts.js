
const express = require("express");
const router = express.Router();

// Import Contact model
const Contact = require("../models/Contact");

// GET /api/contacts - Get all contacts
router.get("/", async (req, res, next) => {
  try {
    const contacts = await Contact.find();

    res.status(200).json(contacts);
  } catch (error) {
    next(error);
  }
});

// GET /api/contacts/:id - Get one contact
router.get("/:id", async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found"
      });
    }

    res.status(200).json(contact);
  } catch (error) {
    next(error);
  }
});

// POST /api/contacts - Create a contact
router.post("/", async (req, res, next) => {
  try {
    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({
        message: "Name, email, and phone are required"
      });
    }

    const newContact = await Contact.create({
      name,
      email,
      phone
    });

    res.status(201).json(newContact);
  } catch (error) {
    next(error);
  }
});

// PUT /api/contacts/:id - Update a contact
router.put("/:id", async (req, res, next) => {
  try {
    const { name, email, phone } = req.body;

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        message: "At least one field is required to update a contact"
      });
    }

    if (name !== undefined &&
        (typeof name !== "string" || !name.trim())) {
      return res.status(400).json({
        message: "Name must be a non-empty string"
      });
    }

    if (email !== undefined &&
        (typeof email !== "string" || !email.trim())) {
      return res.status(400).json({
        message: "A valid email address is required"
      });
    }

    if (phone !== undefined &&
        (typeof phone !== "string" || !phone.trim())) {
      return res.status(400).json({
        message: "A valid phone number is required"
      });
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      {
        ...(name !== undefined && { name: name.trim() }),
        ...(email !== undefined && { email: email.trim() }),
        ...(phone !== undefined && { phone: phone.trim() })
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found"
      });
    }

    res.status(200).json({
      message: "Contact updated successfully",
      contact
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/contacts/:id - Delete a contact
router.delete("/:id", async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found"
      });
    }

    res.status(200).json({
      message: "Contact deleted successfully",
      contact
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
