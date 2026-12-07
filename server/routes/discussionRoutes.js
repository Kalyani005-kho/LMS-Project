const express = require("express");

const {
    createDiscussion,
    getCourseDiscussions,
    addReply
} = require("../controllers/discussionController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Create a discussion
router.post("/", protect, createDiscussion);

// Get discussions for a course
router.get("/course/:courseId", getCourseDiscussions);

// Add a reply
router.post("/:id/reply", protect, addReply);

module.exports = router;