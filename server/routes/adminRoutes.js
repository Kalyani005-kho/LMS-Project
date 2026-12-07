const express = require("express");

const {
    getAllUsers,
    getAllCourses
} = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

router.get(
    "/users",
    protect,
    adminMiddleware,
    getAllUsers
);

router.get(
    "/courses",
    protect,
    adminMiddleware,
    getAllCourses
);

module.exports = router;