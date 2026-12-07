const express = require("express");

const {
    enrollCourse,
    getMyEnrollments
} = require("../controllers/enrollmentController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Enroll in a course
router.post("/", protect, enrollCourse);

// Get my enrolled courses
router.get("/my", protect, getMyEnrollments);

module.exports = router;