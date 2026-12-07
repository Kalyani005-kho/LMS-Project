const Discussion = require("../models/Discussion");

// Create a discussion
const createDiscussion = async (req, res) => {
    try {
        const { course, question } = req.body;

        if (!course || !question) {
            return res.status(400).json({
                message: "Please provide course and question"
            });
        }

        const discussion = await Discussion.create({
            course,
            user: req.user.id,
            question
        });

        res.status(201).json({
            message: "Discussion created successfully",
            discussion
        });

    } catch (error) {
        res.status(500).json({
            message: "Discussion creation failed",
            error: error.message
        });
    }
};

// Get discussions for a course
const getCourseDiscussions = async (req, res) => {
    try {
        const { courseId } = req.params;

        const discussions = await Discussion.find({
            course: courseId
        })
            .populate("user", "name email")
            .populate("replies.user", "name email");

        res.status(200).json(discussions);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch discussions",
            error: error.message
        });
    }
};

// Add a reply to a discussion
const addReply = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({
                message: "Please provide a reply message"
            });
        }

        const discussion = await Discussion.findById(req.params.id);

        if (!discussion) {
            return res.status(404).json({
                message: "Discussion not found"
            });
        }

        discussion.replies.push({
            user: req.user.id,
            message
        });

        await discussion.save();

        res.status(200).json({
            message: "Reply added successfully",
            discussion
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add reply",
            error: error.message
        });
    }
};

module.exports = {
    createDiscussion,
    getCourseDiscussions,
    addReply
};