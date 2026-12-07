const express = require("express");

const {
    generateCertificate,
    getMyCertificates
} = require("../controllers/certificateController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, generateCertificate);

router.get("/my", protect, getMyCertificates);

module.exports = router;