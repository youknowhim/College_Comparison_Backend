const express = require("express");
const router = express.Router();
const college = require("./Model");

// GET all places
router.get("/", async (req, res) => {
  try {
    const colleges = await college.find();

    res.status(200).json({
      count: colleges.length,
      data: colleges,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

module.exports = router;