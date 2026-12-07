const Quiz = require("../models/Quiz");
const QuizResult = require("../models/QuizResult");
const Enrollment = require("../models/Enrollment");
const Assignment = require("../models/Assignment");
const Submission = require("../models/Submission");

const submitQuiz = async (req, res) => {
    try {
        const { quizId, answers } = req.body;

        if (!quizId || !answers) {
            return res.status(400).json({
                message: "Please provide quiz ID and answers"
            });
        }

        const quiz = await Quiz.findById(quizId);

        if (!quiz) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }

        let score = 0;
        let totalMarks = 0;

        quiz.questions.forEach((question) => {
            totalMarks += question.marks;

            const submittedAnswer = answers.find(
                (answer) =>
                    answer.questionId === question._id.toString()
            );

            if (
                submittedAnswer &&
                submittedAnswer.answer === question.correctAnswer
            ) {
                score += question.marks;
            }
        });

        const result = await QuizResult.create({
            quiz: quizId,
            student: req.user.id,
            answers,
            score,
            totalMarks
        });

        // Find student's enrollment for this course
        const enrollment = await Enrollment.findOne({
            student: req.user.id,
            course: quiz.course
        });

        if (enrollment) {

            // Count assignments
            const assignments = await Assignment.find({
                course: quiz.course
            });

            // Count submitted assignments
            const submissions = await Submission.find({
                student: req.user.id
            }).populate("assignment");

            const courseSubmissions = submissions.filter(
                (submission) =>
                    submission.assignment &&
                    submission.assignment.course.toString() ===
                        quiz.course.toString()
            );

            // Count quizzes
            const quizzes = await Quiz.find({
                course: quiz.course
            });

            // Count quiz results
            const quizResults = await QuizResult.find({
                student: req.user.id
            }).populate("quiz");

            const courseQuizResults = quizResults.filter(
                (result) =>
                    result.quiz &&
                    result.quiz.course.toString() ===
                        quiz.course.toString()
            );

            // Assignment = 50%
            const assignmentProgress =
                assignments.length > 0
                    ? (courseSubmissions.length / assignments.length) * 50
                    : 0;

            // Quiz = 50%
            const quizProgress =
                quizzes.length > 0
                    ? (courseQuizResults.length / quizzes.length) * 50
                    : 0;

            const progress = Math.min(
                100,
                Math.round(
                    assignmentProgress + quizProgress
                )
            );

            enrollment.progress = progress;
            enrollment.completed = progress === 100;

            await enrollment.save();
        }

        res.status(201).json({
            message: "Quiz submitted successfully",
            result
        });

    } catch (error) {
        res.status(500).json({
            message: "Quiz submission failed",
            error: error.message
        });
    }
};

const getMyQuizResults = async (req, res) => {
    try {
        const results = await QuizResult.find({
            student: req.user.id
        })
            .populate("quiz")
            .populate("student", "name email");

        res.status(200).json(results);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch quiz results",
            error: error.message
        });
    }
};

module.exports = {
    submitQuiz,
    getMyQuizResults
};