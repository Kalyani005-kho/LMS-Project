const express = require("express");

const {
    createMaterial,
    getCourseMaterials
} = require("../controllers/materialController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// Create course material

router.post(
    "/",
    protect,
    allowRoles("instructor", "admin"),
    createMaterial
);
// Get materials for a course
router.get("/course/:courseId", getCourseMaterials);

module.exports = router;