import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <div className="dashboard-page">

            {/* Top Header */}
            <div className="dashboard-topbar">
                <div className="dashboard-brand">
                    <div className="brand-icon">🎓</div>

                    <div>
                        <h1>LMS</h1>
                        <p>Learning Management System</p>
                    </div>
                </div>

                <button
                    className="dashboard-logout"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>


            {/* Welcome Section */}
            <div className="dashboard-welcome">

                <div>
                    <p className="welcome-small">
                        STUDENT DASHBOARD
                    </p>

                    <h2>
                        Welcome back, {user?.name || "Student"}! 👋
                    </h2>

                    <p className="welcome-text">
                        Continue your learning journey and keep
                        building your skills.
                    </p>
                </div>

                <div className="user-profile-card">

                    <div className="user-avatar">
                        {user?.name
                            ? user.name.charAt(0).toUpperCase()
                            : "U"}
                    </div>

                    <div>
                        <h3>{user?.name || "Student"}</h3>
                        <p>{user?.email || "No email available"}</p>
                        <span>
                            {user?.role || "student"}
                        </span>
                    </div>

                </div>

            </div>


            {/* Quick Stats */}
            <div className="dashboard-stats">

                <div className="stat-card">
                    <div className="stat-icon">📚</div>

                    <div>
                        <h3>My Courses</h3>
                        <p>Continue learning</p>
                    </div>
                </div>


                <div className="stat-card">
                    <div className="stat-icon">📝</div>

                    <div>
                        <h3>Assignments</h3>
                        <p>Manage your work</p>
                    </div>
                </div>


                <div className="stat-card">
                    <div className="stat-icon">🏆</div>

                    <div>
                        <h3>Certificates</h3>
                        <p>View achievements</p>
                    </div>
                </div>

            </div>


            {/* Features */}
            <div className="dashboard-section">

                <div className="section-heading">
                    <h2>Learning Center</h2>

                    <p>
                        Access all your LMS features from one place.
                    </p>
                </div>


                <div className="dashboard-feature-grid">

                    <div
                        className="dashboard-feature-card"
                        onClick={() => navigate("/courses")}
                    >
                        <div className="feature-icon">📚</div>

                        <h3>My Courses</h3>

                        <p>
                            View your enrolled courses and
                            continue learning.
                        </p>

                        <span>Open Courses →</span>
                    </div>


                    <div
                        className="dashboard-feature-card"
                        onClick={() => navigate("/assignments")}
                    >
                        <div className="feature-icon">📝</div>

                        <h3>Assignments</h3>

                        <p>
                            Submit assignments and check your
                            grades and feedback.
                        </p>

                        <span>View Assignments →</span>
                    </div>


                    <div
                        className="dashboard-feature-card"
                        onClick={() => navigate("/quizzes")}
                    >
                        <div className="feature-icon">🧠</div>

                        <h3>Quizzes</h3>

                        <p>
                            Test your knowledge with course
                            quizzes.
                        </p>

                        <span>Take Quiz →</span>
                    </div>


                    <div
                        className="dashboard-feature-card"
                        onClick={() => navigate("/progress")}
                    >
                        <div className="feature-icon">📈</div>

                        <h3>My Progress</h3>

                        <p>
                            Track your learning progress and
                            completed courses.
                        </p>

                        <span>View Progress →</span>
                    </div>


                    <div
                        className="dashboard-feature-card"
                        onClick={() => navigate("/certificates")}
                    >
                        <div className="feature-icon">🏆</div>

                        <h3>Certificates</h3>

                        <p>
                            View and access your earned course
                            certificates.
                        </p>

                        <span>View Certificates →</span>
                    </div>


                    <div
                        className="dashboard-feature-card"
                        onClick={() => navigate("/discussions")}
                    >
                        <div className="feature-icon">💬</div>

                        <h3>Discussions</h3>

                        <p>
                            Ask questions and interact with
                            other learners.
                        </p>

                        <span>Join Discussion →</span>
                    </div>


                    <div
                        className="dashboard-feature-card"
                        onClick={() => navigate("/quiz-results")}
                    >
                        <div className="feature-icon">📊</div>

                        <h3>Quiz Results</h3>

                        <p>
                            Review your previous quiz scores
                            and results.
                        </p>

                        <span>View Results →</span>
                    </div>

                </div>

            </div>


            {/* Footer */}
            <div className="dashboard-footer">
                <p>
                    © 2026 Learning Management System
                </p>
            </div>

        </div>
    );
};

export default Dashboard;