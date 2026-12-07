const Quiz = require("../models/Quiz");

// Create a quiz
const createQuiz = async (req, res) => {
    try {
        const {
            course,
            title,
            description,
            questions
        } = req.body;

        if (!course || !title || !questions || questions.length === 0) {
            return res.status(400).json({
                message: "Please provide course, title and questions"
            });
        }

        const quiz = await Quiz.create({
            course,
            title,
            description,
            questions,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Quiz created successfully",
            quiz
        });

    } catch (error) {
        res.status(500).json({
            message: "Quiz creation failed",
            error: error.message
        });
    }
};

// Get quizzes for a course
const getCourseQuizzes = async (req, res) => {
    try {
        const { courseId } = req.params;

        const quizzes = await Quiz.find({
            course: courseId
        }).populate("createdBy", "name email");

        res.status(200).json(quizzes);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch quizzes",
            error: error.message
        });
    }
};

module.exports = {
    createQuiz,
    getCourseQuizzes
};