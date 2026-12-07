const express = require("express");

const {
    updateProgress,
    getMyProgress
} = require("../controllers/progressController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Update course progress
router.put("/:id", protect, updateProgress);

// Get student's progress
router.get("/my", protect, getMyProgress);

module.exports = router;