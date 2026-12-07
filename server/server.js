const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const materialRoutes = require("./routes/materialRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const submissionRoutes = require("./routes/submissionRoutes");
const quizRoutes = require("./routes/quizRoutes");
const quizResultRoutes = require("./routes/quizResultRoutes");
const discussionRoutes = require("./routes/discussionRoutes");
const progressRoutes = require("./routes/progressRoutes");
const certificateRoutes = require("./routes/certificateRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);
// Course routes
app.use("/api/courses", courseRoutes);
//Enrollment routes
app.use("/api/enrollments", enrollmentRoutes);
// Material routes
app.use("/api/materials", materialRoutes);
//Assignment routes
app.use("/api/assignments", assignmentRoutes);
//Submission routes
app.use("/api/submissions", submissionRoutes);
//quiz routes
app.use("/api/quizzes", quizRoutes);
//quizresult routes
app.use("/api/quiz-results", quizResultRoutes);
//discussion routes
app.use("/api/discussions", discussionRoutes);
//progress routes
app.use("/api/progress", progressRoutes);
//certificate routes
app.use("/api/certificates", certificateRoutes);
//admin routes
app.use("/api/admin", adminRoutes);

// Test route
app.get("/", (req, res) => {
    res.json({
        message: "LMS Backend API is running successfully!"
    });
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});