const express = require("express");

const {
    submitAssignment,
    getMySubmissions,
    gradeSubmission
} = require("../controllers/submissionController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/", protect, submitAssignment);

router.get("/my", protect, getMySubmissions);

router.put(
    "/:id/grade",
    protect,
    allowRoles("instructor", "admin"),
    gradeSubmission
);

module.exports = router;