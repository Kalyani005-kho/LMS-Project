const Enrollment = require("../models/Enrollment");

// Enroll student in a course
const enrollCourse = async (req, res) => {
    try {
        const { courseId } = req.body;

        if (!courseId) {
            return res.status(400).json({
                message: "Course ID is required"
            });
        }

        // Check if already enrolled
        const existingEnrollment = await Enrollment.findOne({
            student: req.user.id,
            course: courseId
        });

        if (existingEnrollment) {
            return res.status(400).json({
                message: "You are already enrolled in this course"
            });
        }

        const enrollment = await Enrollment.create({
            student: req.user.id,
            course: courseId
        });

        res.status(201).json({
            message: "Course enrolled successfully",
            enrollment
        });

    } catch (error) {
        res.status(500).json({
            message: "Enrollment failed",
            error: error.message
        });
    }
};

// Get courses enrolled by logged-in student
const getMyEnrollments = async (req, res) => {
    try {
        const enrollments = await Enrollment.find({
            student: req.user.id
        })
            .populate("course")
            .populate("student", "name email");

        res.status(200).json(enrollments);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch enrollments",
            error: error.message
        });
    }
};

module.exports = {
    enrollCourse,
    getMyEnrollments
};