const express = require("express");

const protect = require("../middleware/authMiddleware");

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/protected", protect, (req, res) => {
    res.json({
        message: "You are authorized!",
        user: req.user
    });
});

module.exports = router;