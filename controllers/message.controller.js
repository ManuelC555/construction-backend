export const createMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: "All fields are required",
      });
    }

    // TEMPORAIRE : PAS DE DB SUR RENDER
    console.log("📩 New message received:", { name, email, message });

    return res.status(201).json({
      success: true,
      message: "Message received successfully",
    });
  } catch (error) {
    console.error("CONTROLLER ERROR:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
};
