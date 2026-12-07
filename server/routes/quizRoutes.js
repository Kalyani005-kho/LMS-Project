const express = require("express");

const {
    createQuiz,
    getCourseQuizzes
} = require("../controllers/quizController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.post(
    "/",
    protect,
    allowRoles("instructor", "admin"),
    createQuiz
);

router.get("/course/:courseId", getCourseQuizzes);

module.exports = router;
