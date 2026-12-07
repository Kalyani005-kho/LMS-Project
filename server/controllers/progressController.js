const Enrollment = require("../models/Enrollment");
const Assignment = require("../models/Assignment");
const Submission = require("../models/Submission");
const Quiz = require("../models/Quiz");
const QuizResult = require("../models/QuizResult");

// Update course progress based on completed activities
const updateProgress = async (req, res) => {
    try {
        const enrollment = await Enrollment.findOne({
            _id: req.params.id,
            student: req.user.id
        });

        if (!enrollment) {
            return res.status(404).json({
                message: "Enrollment not found"
            });
        }

        const courseId = enrollment.course;

        // Count assignments for this course
        const assignments = await Assignment.find({
            course: courseId
        });

        // Count submitted assignments
        const submissions = await Submission.find({
            student: req.user.id
        }).populate("assignment");

        const courseSubmissions = submissions.filter(
            (submission) =>
                submission.assignment &&
                submission.assignment.course.toString() === courseId.toString()
        );

        // Count quizzes for this course
        const quizzes = await Quiz.find({
            course: courseId
        });

        // Count quiz results
        const QuizResult = require("../models/QuizResult");

        const quizResults = await QuizResult.find({
            student: req.user.id
        }).populate("quiz");

        const courseQuizResults = quizResults.filter(
            (result) =>
                result.quiz &&
                result.quiz.course.toString() === courseId.toString()
        );

        // Calculate activity completion
        let progress = 0;

        const assignmentProgress =
            assignments.length > 0
                ? (courseSubmissions.length / assignments.length) * 50
                : 0;

        const quizProgress =
            quizzes.length > 0
                ? (courseQuizResults.length / quizzes.length) * 50
                : 0;

        progress = Math.round(assignmentProgress + quizProgress);

        if (progress > 100) {
            progress = 100;
        }

        enrollment.progress = progress;
        enrollment.completed = progress === 100;

        await enrollment.save();

        res.status(200).json({
            message: "Progress updated successfully",
            progress: enrollment.progress,
            completed: enrollment.completed,
            enrollment
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update progress",
            error: error.message
        });
    }
};

// Get student's progress
const getMyProgress = async (req, res) => {
    try {
        const enrollments = await Enrollment.find({
            student: req.user.id
        })
            .populate("course")
            .populate("student", "name email");

        res.status(200).json(enrollments);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch progress",
            error: error.message
        });
    }
};

module.exports = {
    updateProgress,
    getMyProgress
};