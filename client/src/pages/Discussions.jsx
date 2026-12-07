import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Discussions = () => {
    const navigate = useNavigate();
    const [discussions, setDiscussions] = useState([]);
    const [question, setQuestion] = useState("");
    const [message, setMessage] = useState("");

    const fetchDiscussions = async () => {
        try {
            const response = await API.get(
                "/discussions/course/6aba838377494dbdea4084dc"
            );

            setDiscussions(response.data);
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Failed to load discussions"
            );
        }
    };

    useEffect(() => {
        fetchDiscussions();
    }, []);

    const handleAskQuestion = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/discussions",
                {
                    course: "6aba838377494dbdea4084dc",
                    question
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message);
            setQuestion("");

            fetchDiscussions();
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Failed to create discussion"
            );
        }
    };

    return (
        <div>
            <h1>Course Discussions</h1>
            <button onClick={() => navigate("/dashboard")}>
                Back to Dashboard
            </button>

            <br />
            <br />

            <h2>MERN Stack Development</h2>

            <p>
                Ask questions and discuss topics related to the course.
            </p>

            <h3>Ask a Question</h3>

            <form onSubmit={handleAskQuestion}>
                <textarea
                    value={question}
                    onChange={(e) =>
                        setQuestion(e.target.value)
                    }
                    placeholder="Type your question here..."
                    rows="4"
                    cols="50"
                    required
                />

                <br />
                <br />

                <button type="submit">
                    Ask Question
                </button>
            </form>

            {message && <p>{message}</p>}

            <hr />

            <h3>Existing Discussions</h3>

            {discussions.length === 0 && (
                <p>No discussions available.</p>
            )}

            {discussions.map((discussion) => (
                <div key={discussion._id}>
                    <h4>Question</h4>

                    <p>{discussion.question}</p>

                    <p>
                        Asked by:{" "}
                        {discussion.user?.name}
                    </p>

                    <h4>Replies</h4>

                    {discussion.replies.length === 0 ? (
                        <p>No replies yet.</p>
                    ) : (
                        discussion.replies.map((reply) => (
                            <div key={reply._id}>
                                <p>
                                    <strong>
                                        {reply.user?.name}:
                                    </strong>{" "}
                                    {reply.message}
                                </p>
                            </div>
                        ))
                    )}

                    <hr />
                </div>
            ))}
        </div>
    );
};

export default Discussions;