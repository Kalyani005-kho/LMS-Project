import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const QuizResults = () => {
    const navigate = useNavigate();
    const [results, setResults] = useState([]);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get(
                    "/quiz-results/my",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setResults(response.data);
            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    "Failed to load quiz results"
                );
            }
        };

        fetchResults();
    }, []);

    return (
        <div>
            <h1>My Quiz Results</h1>
            <button onClick={() => navigate("/dashboard")}>
                Back to Dashboard
            </button>

            <br />
            <br />

            {message && <p>{message}</p>}

            {results.length === 0 && !message && (
                <p>No quiz results available.</p>
            )}

            {results.map((result) => (
                <div key={result._id}>
                    <h2>{result.quiz.title}</h2>

                    <p>
                        Score: {result.score}/{result.totalMarks}
                    </p>

                    <p>
                        Percentage:{" "}
                        {Math.round(
                            (result.score / result.totalMarks) * 100
                        )}
                        %
                    </p>

                    <hr />
                </div>
            ))}
        </div>
    );
};

export default QuizResults;