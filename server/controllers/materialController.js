const Material = require("../models/Material");

// Create a new course material
const createMaterial = async (req, res) => {
    try {
        const {
            course,
            title,
            description,
            type,
            url
        } = req.body;

        if (!course || !title || !type || !url) {
            return res.status(400).json({
                message: "Please provide course, title, type and URL"
            });
        }

        const material = await Material.create({
            course,
            title,
            description,
            type,
            url,
            uploadedBy: req.user.id
        });

        res.status(201).json({
            message: "Material created successfully",
            material
        });

    } catch (error) {
        res.status(500).json({
            message: "Material creation failed",
            error: error.message
        });
    }
};

// Get materials for a course
const getCourseMaterials = async (req, res) => {
    try {
        const { courseId } = req.params;

        const materials = await Material.find({
            course: courseId
        }).populate("uploadedBy", "name email");

        res.status(200).json(materials);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch course materials",
            error: error.message
        });
    }
};

module.exports = {
    createMaterial,
    getCourseMaterials
};