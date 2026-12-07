import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

const CourseDetails = () => {
    const navigate = useNavigate();
    const { courseId } = useParams();

    const [course, setCourse] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const response = await API.get("/courses");

                const selectedCourse = response.data.find(
                    (item) => item._id === courseId
                );

                if (!selectedCourse) {
                    setMessage("Course not found");
                    return;
                }

                setCourse(selectedCourse);
            } catch (error) {
                setMessage("Failed to load course");
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();
    }, [courseId]);

    const handleEnroll = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                setMessage("Please login first");
                return;
            }

            const response = await API.post(
                "/enrollments",
                {
                    courseId: course._id
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(
                response.data.message ||
                "Course enrolled successfully"
            );
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Enrollment failed"
            );
        }
    };

    const getCourseImage = (title) => {
        if (title === "Python Programming") {
            return "/course-images/python.jfif";
        }

        if (title === "MERN Stack Development") {
            return "/course-images/mern.jfif";
        }

        if (title === "Data Science Fundamentals") {
            return "/course-images/data-science.jfif";
        }

        if (title === "Java Programming") {
            return "/course-images/java.jfif";
        }

        if (title === "Machine Learning Basics") {
            return "/course-images/machine-learning.jfif";
        }

        return "";
    };

    if (loading) {
        return (
            <div className="page-container">
                <h1>Loading course...</h1>
            </div>
        );
    }

    if (!course) {
        return (
            <div className="page-container">
                <h1>Course Details</h1>

                <p className="error-message">
                    {message || "Course not found"}
                </p>

                <button
                    className="back-button"
                    onClick={() => navigate("/courses")}
                >
                    Back to Courses
                </button>
            </div>
        );
    }

    return (
        <div className="page-container">

            <h1>Course Details</h1>

            <button
                className="back-button"
                onClick={() => navigate("/courses")}
            >
                Back to Courses
            </button>

            <div className="course-card">

                {getCourseImage(course.title) && (
                    <img
                        src={getCourseImage(course.title)}
                        alt={course.title}
                        style={{
                            width: "100%",
                            maxWidth: "600px",
                            height: "300px",
                            objectFit: "cover",
                            borderRadius: "10px",
                            marginBottom: "20px"
                        }}
                    />
                )}

                <h2>{course.title}</h2>

                <p>
                    {course.description}
                </p>

                <p>
                    <strong>Category:</strong>{" "}
                    {course.category}
                </p>

                <p>
                    <strong>Duration:</strong>{" "}
                    {course.duration}
                </p>

                <p>
                    <strong>Price:</strong>{" "}
                    ₹{course.price}
                </p>

                <hr />

                <h2>Course Contents</h2>

                {course.title === "MERN Stack Development" && (
                    <div>
                        <p>MongoDB</p>
                        <p>Express.js</p>
                        <p>React.js</p>
                        <p>Node.js</p>
                    </div>
                )}

                {course.title === "Python Programming" && (
                    <div>
                        <p>Python Basics</p>
                        <p>Variables and Data Types</p>
                        <p>Functions</p>
                        <p>Object-Oriented Programming</p>
                    </div>
                )}

                {course.title === "Data Science Fundamentals" && (
                    <div>
                        <p>Python for Data Science</p>
                        <p>Data Analysis</p>
                        <p>Data Visualization</p>
                        <p>Introduction to Statistics</p>
                    </div>
                )}

                {course.title === "Java Programming" && (
                    <div>
                        <p>Java Basics</p>
                        <p>Object-Oriented Programming</p>
                        <p>Classes and Objects</p>
                        <p>Exception Handling</p>
                    </div>
                )}

                {course.title === "Machine Learning Basics" && (
                    <div>
                        <p>Machine Learning Fundamentals</p>
                        <p>Data Preparation</p>
                        <p>Supervised Learning</p>
                        <p>Model Training and Prediction</p>
                    </div>
                )}

                <br />

                {message && (
                    <p
                        className={
                            message.toLowerCase().includes("success")
                                ? "success-message"
                                : "error-message"
                        }
                    >
                        {message}
                    </p>
                )}

                <button onClick={handleEnroll}>
                    Enroll in Course
                </button>

            </div>
        </div>
    );
};

export default CourseDetails;