const Certificate = require("../models/Certificate");
const Enrollment = require("../models/Enrollment");

const generateCertificate = async (req, res) => {
    try {
        const { courseId } = req.body;

        if (!courseId) {
            return res.status(400).json({
                message: "Course ID is required"
            });
        }

        // Check if the student completed the course
        const enrollment = await Enrollment.findOne({
            student: req.user.id,
            course: courseId
        });

        if (!enrollment) {
            return res.status(404).json({
                message: "Enrollment not found"
            });
        }

        if (!enrollment.completed) {
            return res.status(400).json({
                message: "Complete the course before generating a certificate"
            });
        }

        // Check if certificate already exists
        const existingCertificate = await Certificate.findOne({
            student: req.user.id,
            course: courseId
        });

        if (existingCertificate) {
            return res.status(200).json({
                message: "Certificate already exists",
                certificate: existingCertificate
            });
        }

        // Generate unique certificate ID
        const certificateId =
            "CERT-" +
            Date.now() +
            "-" +
            Math.floor(Math.random() * 10000);

        const certificate = await Certificate.create({
            student: req.user.id,
            course: courseId,
            certificateId
        });

        res.status(201).json({
            message: "Certificate generated successfully",
            certificate
        });

    } catch (error) {
        res.status(500).json({
            message: "Certificate generation failed",
            error: error.message
        });
    }
};

const getMyCertificates = async (req, res) => {
    try {
        const certificates = await Certificate.find({
            student: req.user.id
        })
            .populate("student", "name email")
            .populate("course", "title description");

        res.status(200).json(certificates);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch certificates",
            error: error.message
        });
    }
};

module.exports = {
    generateCertificate,
    getMyCertificates
};