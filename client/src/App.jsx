import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Assignments from "./pages/Assignments";
import Quizzes from "./pages/Quizzes";
import Progress from "./pages/Progress";
import Certificates from "./pages/Certificates";
import Discussions from "./pages/Discussions";
import QuizResults from "./pages/QuizResults";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public routes */}
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected routes */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/courses"
                    element={
                        <ProtectedRoute>
                            <Courses />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/course-details/:courseId"
                    element={
                        <ProtectedRoute>
                            <CourseDetails />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/assignments"
                    element={
                        <ProtectedRoute>
                            <Assignments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/quizzes"
                    element={
                        <ProtectedRoute>
                            <Quizzes />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/progress"
                    element={
                        <ProtectedRoute>
                            <Progress />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/certificates"
                    element={
                        <ProtectedRoute>
                            <Certificates />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/discussions"
                    element={
                        <ProtectedRoute>
                            <Discussions />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/quiz-results"
                    element={
                        <ProtectedRoute>
                            <QuizResults />
                        </ProtectedRoute>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;