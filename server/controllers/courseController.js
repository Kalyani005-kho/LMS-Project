const Course = require("../models/Course");

// Create a new course
const createCourse = async (req, res) => {
    try {
        const { title, description, category, duration, price,image} = req.body;

        if (!title || !description || !category) {
            return res.status(400).json({
                message: "Please provide title, description and category"
            });
        }

        const course = await Course.create({
            title,
            description,
            category,
            duration,
            price,
            image,
            instructor: req.user.id
        });

        res.status(201).json({
            message: "Course created successfully",
            course
        });

    } catch (error) {
        res.status(500).json({
            message: "Course creation failed",
            error: error.message
        });
    }
};

// Get all courses
const getCourses = async (req, res) => {
    try {
        const courses = await Course.find()
            .populate("instructor", "name email");

        res.status(200).json(courses);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch courses",
            error: error.message
        });
    }
};

module.exports = {
    createCourse,
    getCourses
};