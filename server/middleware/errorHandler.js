export function notFoundHandler(req, res) {
  res.status(404).json({
    error: `API route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, _req, res, _next) {
  console.error("[api error]", err.message);

  if (err.name === "ValidationError") {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: details[0] || "Validation failed.", details });
  }

  if (err.code === 11000) {
    return res.status(409).json({ error: "A record with that unique value already exists." });
  }

  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ error: "Attachment exceeds the 10 MB size limit." });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ error: "Invalid identifier format." });
  }

  const status = err.statusCode || 500;
  res.status(status).json({
    error: status === 500 ? "Internal server error." : err.message,
  });
}
