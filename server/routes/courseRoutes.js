const express = require("express");

const {
    createCourse,
    getCourses
} = require("../controllers/courseController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const router = express.Router();


// Create a course
router.post(
    "/",
    protect,
    allowRoles("instructor", "admin"),
    createCourse
);

// Get all courses
router.get("/", getCourses);

module.exports = router;