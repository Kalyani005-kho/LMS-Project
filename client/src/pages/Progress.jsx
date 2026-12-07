import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Progress = () => {
    const navigate = useNavigate();
    const [enrollments, setEnrollments] = useState([]);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchProgress = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/progress/my", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setEnrollments(response.data);
            } catch (error) {
                setMessage("Failed to load progress");
            }
        };

        fetchProgress();
    }, []);

    return (
        <div>
            <h1>My Progress</h1>
            <button onClick={() => navigate("/dashboard")}>
                Back to Dashboard
            </button>

           <br />
           <br />

            {message && <p>{message}</p>}

            {enrollments.length === 0 && !message && (
                <p>No enrolled courses found.</p>
            )}

            {enrollments.map((enrollment) => (
                <div key={enrollment._id}>
                    <h2>{enrollment.course.title}</h2>

                    <p>
                        Course Progress: {enrollment.progress}%
                    </p>

                    <progress
                        value={enrollment.progress}
                        max="100"
                    ></progress>

                    <p>
                        Status:{" "}
                        {enrollment.completed
                            ? "Course Completed"
                            : "In Progress"}
                    </p>

                    <hr />
                </div>
            ))}
        </div>
    );
};

export default Progress;