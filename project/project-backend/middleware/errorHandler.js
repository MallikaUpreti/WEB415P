
const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message);

  // If response has already been sent
  if (res.headersSent) {
    return next(err);
  }

  // Invalid JSON error
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      message: "Invalid JSON format"
    });
  }

  // General server error
  res.status(err.status || 500).json({
    message: err.status && err.status < 500
      ? err.message
      : "Internal server error"
  });
};

module.exports = errorHandler;
