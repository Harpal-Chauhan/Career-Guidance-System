export const notFoundHandler = (req, res) => {
  return res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler = (error, _req, res, _next) => {
  if (res.headersSent) return;

  if (error?.type === "entity.parse.failed" || error instanceof SyntaxError && error?.status === 400) {
    return res.status(400).json({ success: false, message: "Invalid JSON request body." });
  }

  if (error?.type === "entity.too.large") {
    return res.status(413).json({ success: false, message: "Request body is too large." });
  }

  console.error("Unhandled server error:", error);
  return res.status(500).json({
    success: false,
    message: "An unexpected server error occurred. Please try again.",
  });
};
