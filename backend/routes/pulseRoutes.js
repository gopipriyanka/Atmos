const express = require("express");
const router = express.Router();
const Pulse = require("../models/Pulse");
const auth = require("../middleware/authMiddleware");

// 👉 Submit Pulse (Employee)
router.post("/", auth, async (req, res) => {
  try {
    const { score, comment } = req.body;
    const userId = req.user.id; // ✅ FROM JWT

    if (!score) {
      return res.status(400).json({ message: "Score is required" });
    }

    // 1️⃣ Save pulse
    await Pulse.create({
      user: userId,
      score,
      comment,
    });

    // 2️⃣ Aggregate anonymous analytics
    const analytics = await Pulse.aggregate([
      {
        $group: {
          _id: null,
          averageScore: { $avg: "$score" },
          totalResponses: { $sum: 1 },
          score1: { $sum: { $cond: [{ $eq: ["$score", 1] }, 1, 0] } },
          score2: { $sum: { $cond: [{ $eq: ["$score", 2] }, 1, 0] } },
          score3: { $sum: { $cond: [{ $eq: ["$score", 3] }, 1, 0] } },
          score4: { $sum: { $cond: [{ $eq: ["$score", 4] }, 1, 0] } },
          score5: { $sum: { $cond: [{ $eq: ["$score", 5] }, 1, 0] } },
        },
      },
    ]);

    const finalAnalytics = analytics[0] || {
      averageScore: 0,
      totalResponses: 0,
      score1: 0,
      score2: 0,
      score3: 0,
      score4: 0,
      score5: 0,
    };

    // ✅ CORRECT SOCKET.IO EMIT
    const io = req.app.get("io");
    io.emit("pulse_update", finalAnalytics);

    res.status(201).json({
      message: "Pulse submitted successfully",
    });
  } catch (error) {
    console.error("PULSE SUBMIT ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// 👉 Fetch analytics (Manager)
router.get("/analytics", auth, async (req, res) => {
  try {
    const analytics = await Pulse.aggregate([
      {
        $group: {
          _id: null,
          averageScore: { $avg: "$score" },
          totalResponses: { $sum: 1 },
          score1: { $sum: { $cond: [{ $eq: ["$score", 1] }, 1, 0] } },
          score2: { $sum: { $cond: [{ $eq: ["$score", 2] }, 1, 0] } },
          score3: { $sum: { $cond: [{ $eq: ["$score", 3] }, 1, 0] } },
          score4: { $sum: { $cond: [{ $eq: ["$score", 4] }, 1, 0] } },
          score5: { $sum: { $cond: [{ $eq: ["$score", 5] }, 1, 0] } },
        },
      },
    ]);

    res.status(200).json(analytics[0] || {});
  } catch (error) {
    console.error("PULSE ANALYTICS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
