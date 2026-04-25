const express = require("express");
const router = express.Router();
const college = require("../models/College");

// GET /api/colleges/filter
router.get("/filter", async (req, res) => {
  try {
    const { location, minFees, maxFees, rating, sort } = req.query;

    let query = {};

    // Filter by location
    if (location) {
      query.location = { $regex: location, $options: "i" }; // case-insensitive
    }

    // Filter by fees range
    if (minFees || maxFees) {
      query.fees = {};
      if (minFees) query.fees.$gte = Number(minFees);
      if (maxFees) query.fees.$lte = Number(maxFees);
    }

    // Filter by minimum rating
    if (rating) {
      query.rating = { $gte: Number(rating) };
    }

    // Sorting
    let sortOption = {};
    if (sort === "fees_asc") sortOption.fees = 1;
    if (sort === "fees_desc") sortOption.fees = -1;
    if (sort === "rating_desc") sortOption.rating = -1;

    const colleges = await college.find(query).sort(sortOption);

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