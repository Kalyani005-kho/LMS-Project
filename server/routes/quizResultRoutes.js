const express = require("express");

const {
    submitQuiz,
    getMyQuizResults
} = require("../controllers/quizResultController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, submitQuiz);

router.get("/my", protect, getMyQuizResults);

module.exports = router;