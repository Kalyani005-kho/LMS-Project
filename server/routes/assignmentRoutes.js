const express = require("express");

const {
    createAssignment,
    getCourseAssignments
} = require("../controllers/assignmentController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.post(
    "/",
    protect,
    allowRoles("instructor", "admin"),
    createAssignment
);

router.get("/course/:courseId", getCourseAssignments);

module.exports = router;