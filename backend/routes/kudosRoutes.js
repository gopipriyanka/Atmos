const express = require("express");
const router = express.Router();
const Kudos = require("../models/Kudos");

/**
 * ✅ GET all kudos (for live feed)
 */
router.get("/", async (req, res) => {
  try {
    const kudos = await Kudos.find()
      .populate("fromUser", "name email")
      .populate("toUser", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(kudos);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


/**
 * ✅ POST new kudos
 */
router.post("/", async (req, res) => {
  try {
    const { fromUser, toUser, message } = req.body;

    if (!fromUser || !toUser || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const kudos = await Kudos.create({
      fromUser,
      toUser,
      message,
    });

    // 🔥 Broadcast to all clients
    req.io.emit("new_kudos", kudos);

    res.status(201).json({
      message: "Kudos sent successfully",
      kudos,
    });
  } catch (error) {
    console.error("KUDOS ERROR:", error.message);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

module.exports = router;
