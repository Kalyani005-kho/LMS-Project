const Assignment = require("../models/Assignment");
const Submission = require("../models/Submission");
const Enrollment = require("../models/Enrollment");
const Quiz = require("../models/Quiz");
const QuizResult = require("../models/QuizResult");

// Submit assignment
const submitAssignment = async (req, res) => {
    try {
        const { assignmentId, answer } = req.body;

        if (!assignmentId || !answer) {
            return res.status(400).json({
                message: "Please provide assignment ID and answer"
            });
        }

        const assignment = await Assignment.findById(assignmentId);

        if (!assignment) {
            return res.status(404).json({
                message: "Assignment not found"
            });
        }

        const existingSubmission = await Submission.findOne({
            assignment: assignmentId,
            student: req.user.id
        });

        if (existingSubmission) {
            return res.status(400).json({
                message: "Assignment already submitted"
            });
        }

        const submission = await Submission.create({
            assignment: assignmentId,
            student: req.user.id,
            answer
        });

        // Find student's enrollment for this course
        const enrollment = await Enrollment.findOne({
            student: req.user.id,
            course: assignment.course
        });

        if (enrollment) {
            // Check assignment completion
            const assignments = await Assignment.find({
                course: assignment.course
            });

            const submissions = await Submission.find({
                student: req.user.id
            }).populate("assignment");

            const courseSubmissions = submissions.filter(
                (submission) =>
                    submission.assignment &&
                    submission.assignment.course.toString() ===
                        assignment.course.toString()
            );

            // Check quiz completion
            const quizzes = await Quiz.find({
                course: assignment.course
            });

            const quizResults = await QuizResult.find({
                student: req.user.id
            }).populate("quiz");

            const courseQuizResults = quizResults.filter(
                (result) =>
                    result.quiz &&
                    result.quiz.course.toString() ===
                        assignment.course.toString()
            );

            const assignmentProgress =
                assignments.length > 0
                    ? (courseSubmissions.length / assignments.length) * 50
                    : 0;

            const quizProgress =
                quizzes.length > 0
                    ? (courseQuizResults.length / quizzes.length) * 50
                    : 0;

            const progress = Math.min(
                100,
                Math.round(assignmentProgress + quizProgress)
            );

            enrollment.progress = progress;
            enrollment.completed = progress === 100;

            await enrollment.save();
        }

        res.status(201).json({
            message: "Assignment submitted successfully",
            submission
        });

    } catch (error) {
        res.status(500).json({
            message: "Assignment submission failed",
            error: error.message
        });
    }
};

// Get student's submissions
const getMySubmissions = async (req, res) => {
    try {
        const submissions = await Submission.find({
            student: req.user.id
        })
            .populate("assignment")
            .populate("student", "name email");

        res.status(200).json(submissions);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch submissions",
            error: error.message
        });
    }
};

// Grade submission
const gradeSubmission = async (req, res) => {
    try {
        const { marks, feedback } = req.body;

        const submission = await Submission.findById(req.params.id);

        if (!submission) {
            return res.status(404).json({
                message: "Submission not found"
            });
        }

        submission.marks = marks;
        submission.feedback = feedback;

        await submission.save();

        res.status(200).json({
            message: "Submission graded successfully",
            submission
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to grade submission",
            error: error.message
        });
    }
};

module.exports = {
    submitAssignment,
    getMySubmissions,
    gradeSubmission
};