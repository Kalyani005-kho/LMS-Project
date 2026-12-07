import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Assignments = () => {
    const navigate = useNavigate();

    const [assignments, setAssignments] = useState([]);
    const [submissions, setSubmissions] = useState([]);
    const [selectedAssignment, setSelectedAssignment] = useState(null);
    const [answer, setAnswer] = useState("");
    const [message, setMessage] = useState("");

    const fetchSubmissions = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/submissions/my", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setSubmissions(response.data);
        } catch (error) {
            console.log("Failed to load submissions:", error);
        }
    };

    useEffect(() => {
        const fetchAssignments = async () => {
            try {
                const token = localStorage.getItem("token");

                // Get courses enrolled by the logged-in student
                const enrollmentResponse = await API.get(
                    "/enrollments/my",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const enrollments = enrollmentResponse.data;

                // Get assignments for every enrolled course
                let allAssignments = [];

                for (const enrollment of enrollments) {
                    const response = await API.get(
                        `/assignments/course/${enrollment.course._id}`
                    );

                    allAssignments = [
                        ...allAssignments,
                        ...response.data
                    ];
                }

                setAssignments(allAssignments);

                await fetchSubmissions();

            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    "Failed to load assignments"
                );
            }
        };

        fetchAssignments();
    }, []);

    const handleSubmitAssignment = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/submissions",
                {
                    assignment: selectedAssignment._id,
                    answer
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message);
            setAnswer("");
            setSelectedAssignment(null);

            await fetchSubmissions();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Assignment submission failed"
            );
        }
    };

    return (
        <div className="page-container">

            <h1>Assignments</h1>

            <button
                className="back-button"
                onClick={() => navigate("/dashboard")}
            >
                Back to Dashboard
            </button>

            <br />
            <br />

            {message && <p>{message}</p>}

            {!selectedAssignment && (
                <>
                    {assignments.length === 0 && !message && (
                        <p>No assignments available for your enrolled courses.</p>
                    )}

                    {assignments.map((assignment) => (
                        <div
                            className="assignment-card"
                            key={assignment._id}
                        >
                            <h2>{assignment.title}</h2>

                            <p>
                                {assignment.description}
                            </p>

                            <p>
                                <strong>Due Date:</strong>{" "}
                                {new Date(
                                    assignment.dueDate
                                ).toLocaleDateString()}
                            </p>

                            <p>
                                <strong>Total Marks:</strong>{" "}
                                {assignment.totalMarks}
                            </p>

                            {(() => {
                                const submission =
                                    submissions.find(
                                        (item) =>
                                            item.assignment?._id ===
                                            assignment._id
                                    );

                                if (!submission) {
                                    return null;
                                }

                                return (
                                    <div>
                                        <h4>
                                            Your Submission
                                        </h4>

                                        <p>
                                            <strong>
                                                Answer:
                                            </strong>{" "}
                                            {submission.answer}
                                        </p>

                                        <p>
                                            <strong>
                                                Marks:
                                            </strong>{" "}
                                            {submission.marks !== null
                                                ? submission.marks
                                                : "Not graded yet"}
                                        </p>

                                        <p>
                                            <strong>
                                                Feedback:
                                            </strong>{" "}
                                            {submission.feedback ||
                                                "No feedback yet"}
                                        </p>
                                    </div>
                                );
                            })()}

                            {!submissions.find(
                                (item) =>
                                    item.assignment?._id ===
                                    assignment._id
                            ) && (
                                <button
                                    onClick={() => {
                                        setSelectedAssignment(
                                            assignment
                                        );
                                        setMessage("");
                                    }}
                                >
                                    Submit Assignment
                                </button>
                            )}

                            <hr />
                        </div>
                    ))}
                </>
            )}

            {selectedAssignment && (
                <div className="assignment-card">

                    <h2>
                        {selectedAssignment.title}
                    </h2>

                    <p>
                        {selectedAssignment.description}
                    </p>

                    <form onSubmit={handleSubmitAssignment}>

                        <label>
                            Your Answer:
                        </label>

                        <br />

                        <textarea
                            value={answer}
                            onChange={(e) =>
                                setAnswer(e.target.value)
                            }
                            rows="8"
                            placeholder="Write your assignment answer here..."
                            required
                        />

                        <br />
                        <br />

                        <button type="submit">
                            Submit Answer
                        </button>

                        <br />
                        <br />

                        <button
                            type="button"
                            onClick={() => {
                                setSelectedAssignment(null);
                                setAnswer("");
                            }}
                        >
                            Cancel
                        </button>

                    </form>
                </div>
            )}

        </div>
    );
};

export default Assignments;