const Assignment = require("../models/Assignment");

// Create a new assignment
const createAssignment = async (req, res) => {
    try {
        const {
            course,
            title,
            description,
            dueDate,
            totalMarks
        } = req.body;

        if (!course || !title || !description || !dueDate || !totalMarks) {
            return res.status(400).json({
                message: "Please provide all assignment details"
            });
        }

        const assignment = await Assignment.create({
            course,
            title,
            description,
            dueDate,
            totalMarks,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Assignment created successfully",
            assignment
        });

    } catch (error) {
        res.status(500).json({
            message: "Assignment creation failed",
            error: error.message
        });
    }
};

// Get assignments for a course
const getCourseAssignments = async (req, res) => {
    try {
        const { courseId } = req.params;

        const assignments = await Assignment.find({
            course: courseId
        }).populate("createdBy", "name email");

        res.status(200).json(assignments);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch assignments",
            error: error.message
        });
    }
};

module.exports = {
    createAssignment,
    getCourseAssignments
};