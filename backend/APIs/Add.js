const express = require("express");
const router = express.Router();
const college = require("./Model");

router.post("/add", async (req, res) => {
  try {
    const { name,location,Fees, rating } = req.body;

    // Basic validation
    if (!name || !fields || !location) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newCollege = new college({
      name,
      Fees,
      location,
      rating,
    });

    const savedCollege = await newCollege.save();

    res.status(201).json({
      message: "Place added successfully",
      data: savedCollege,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

module.exports = router;