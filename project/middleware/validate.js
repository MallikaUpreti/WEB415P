
const validateContact = (req, res, next) => {
  const { name, email, phone } = req.body || {};

  // Check required fields when creating a contact
  if (req.method === "POST") {
    if (!name || !email || !phone) {
      return res.status(400).json({
        message: "Name, email, and phone are required"
      });
    }
  }

  // Validate name if provided
  if (name !== undefined) {
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        message: "Name must be a non-empty string"
      });
    }
  }

  // Validate email if provided
  if (email !== undefined) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      typeof email !== "string" ||
      !emailPattern.test(email.trim())
    ) {
      return res.status(400).json({
        message: "Please provide a valid email address"
      });
    }
  }

  // Validate phone if provided
  if (phone !== undefined) {
    const phonePattern = /^\+?[0-9]{7,15}$/;

    if (
      typeof phone !== "string" ||
      !phonePattern.test(phone.trim())
    ) {
      return res.status(400).json({
        message: "Phone must contain 7 to 15 digits, optionally starting with +"
      });
    }
  }

  // All validations passed
  next();
};

module.exports = {
  validateContact
};
