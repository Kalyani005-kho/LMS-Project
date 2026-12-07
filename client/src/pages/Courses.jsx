import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Courses = () => {
    const navigate = useNavigate();

    const [courses, setCourses] = useState([]);
    const [message, setMessage] = useState("");

    // =========================================
    // FETCH COURSES
    // =========================================

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await API.get("/courses");

                setCourses(response.data);
            } catch (error) {
                console.error("Failed to load courses:", error);

                setMessage("Failed to load courses");
            }
        };

        fetchCourses();
    }, []);


    // =========================================
    // COURSE IMAGE
    // =========================================

    const getCourseImage = (title) => {

        if (title === "Python Programming") {
            return "/course-images/python.jfif";
        }

        if (title === "MERN Stack Development") {
            return "/course-images/mern.jfif";
        }

        if (title === "Data Science Fundamentals") {
            return "/course-images/data-science.webp";
        }

        if (title === "Java Programming") {
            return "/course-images/java.jfif";
        }

        if (title === "Machine Learning Basics") {
            return "/course-images/machine-learning.jfif";
        }

        return "";
    };


    // =========================================
    // VIEW COURSE
    // =========================================

    const handleViewCourse = (courseId) => {
        navigate(`/course-details/${courseId}`);
    };


    // =========================================
    // PAGE UI
    // =========================================

    return (
        <div className="my-courses-container">

            {/* =========================================
                PAGE TITLE
            ========================================= */}

            <h1 className="my-courses-title">
                My Courses
            </h1>


            {/* =========================================
                BACK BUTTON
            ========================================= */}

            <button
                className="back-button"
                onClick={() => navigate("/dashboard")}
            >
                Back to Dashboard
            </button>


            {/* =========================================
                ERROR MESSAGE
            ========================================= */}

            {message && (
                <p className="error-message">
                    {message}
                </p>
            )}


            {/* =========================================
                NO COURSES MESSAGE
            ========================================= */}

            {courses.length === 0 && !message && (
                <p className="no-courses-message">
                    No courses available.
                </p>
            )}


            {/* =========================================
                COURSE GRID
            ========================================= */}

            {courses.length > 0 && (

                <div className="course-grid">

                    {courses.map((course) => {

                        const image = getCourseImage(course.title);

                        return (

                            <div
                                className="course-card"
                                key={course._id}
                            >

                                {/* =========================================
                                    COURSE IMAGE
                                ========================================= */}

                                <div className="course-image-container">

                                    {image ? (

                                        <img
                                            src={image}
                                            alt={course.title}
                                            className="course-image"
                                        />

                                    ) : (

                                        <div className="course-no-image">
                                            No Image
                                        </div>

                                    )}

                                </div>


                                {/* =========================================
                                    COURSE CONTENT
                                ========================================= */}

                                <div className="course-card-content">


                                    {/* COURSE TITLE */}

                                    <h2 className="course-title">
                                        {course.title}
                                    </h2>


                                    {/* COURSE DESCRIPTION */}

                                    <p className="course-description">
                                        {course.description}
                                    </p>


                                    {/* =========================================
                                        COURSE INFORMATION
                                    ========================================= */}

                                    <div className="course-details">

                                        <p>
                                            <strong>
                                                Category:
                                            </strong>{" "}
                                            {course.category}
                                        </p>

                                        <p>
                                            <strong>
                                                Duration:
                                            </strong>{" "}
                                            {course.duration}
                                        </p>

                                        <p>
                                            <strong>
                                                Price:
                                            </strong>{" "}
                                            ₹{course.price}
                                        </p>

                                    </div>


                                    {/* =========================================
                                        VIEW COURSE BUTTON
                                    ========================================= */}

                                    <button
                                        className="view-course-button"
                                        onClick={() =>
                                            handleViewCourse(course._id)
                                        }
                                    >
                                        View Course
                                    </button>

                                </div>

                            </div>

                        );

                    })}

                </div>

            )}

        </div>
    );
};

export default Courses;