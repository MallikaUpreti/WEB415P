
const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message);

  // If response has already been sent
  if (res.headersSent) {
    return next(err);
  }

  // Invalid JSON
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON format"
    });
  }

  // Invalid MongoDB ObjectId
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format"
    });
  }

  // Duplicate MongoDB field
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "This record already exists"
    });
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map(
      (error) => error.message
    );

    return res.status(400).json({
      success: false,
      message: messages.join(", ")
    });
  }

  // General error
  const statusCode = err.status || err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message:
      statusCode < 500
        ? err.message
        : "Internal server error"
  });
};

module.exports = errorHandler;
