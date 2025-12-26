export const errorHandler = (err, req, res, next) => {
  console.error("GLOBAL ERROR:", err);

  res.status(500).json({
    success: false,
    error: "Something went wrong",
  });
};
