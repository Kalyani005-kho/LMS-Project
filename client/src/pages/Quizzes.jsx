import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Quizzes = () => {
    const navigate = useNavigate();

    const [quizzes, setQuizzes] = useState([]);
    const [selectedQuiz, setSelectedQuiz] = useState(null);
    const [answers, setAnswers] = useState({});
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchQuizzes = async () => {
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

                // Get quizzes for every enrolled course
                let allQuizzes = [];

                for (const enrollment of enrollments) {
                    const response = await API.get(
                        `/quizzes/course/${enrollment.course._id}`
                    );

                    allQuizzes = [
                        ...allQuizzes,
                        ...response.data
                    ];
                }

                setQuizzes(allQuizzes);

            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    "Failed to load quizzes"
                );
            }
        };

        fetchQuizzes();
    }, []);

    const handleAnswerChange = (questionId, answer) => {
        setAnswers({
            ...answers,
            [questionId]: answer
        });
    };

    const handleSubmitQuiz = async () => {
        try {
            const token = localStorage.getItem("token");

            const formattedAnswers = Object.keys(answers).map(
                (questionId) => ({
                    questionId,
                    answer: answers[questionId]
                })
            );

            const response = await API.post(
                "/quiz-results",
                {
                    quizId: selectedQuiz._id,
                    answers: formattedAnswers
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(
                `Quiz submitted successfully! Score: ${response.data.result.score}/${response.data.result.totalMarks}`
            );

            setSelectedQuiz(null);
            setAnswers({});

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Quiz submission failed"
            );
        }
    };

    return (
        <div className="page-container">

            <h1>Quizzes</h1>

            <button
                className="back-button"
                onClick={() => navigate("/dashboard")}
            >
                Back to Dashboard
            </button>

            <br />
            <br />

            {message && <p>{message}</p>}

            {!selectedQuiz && (
                <>
                    {quizzes.length === 0 && !message && (
                        <p>No quizzes available for your enrolled courses.</p>
                    )}

                    {quizzes.map((quiz) => (
                        <div
                            className="quiz-card"
                            key={quiz._id}
                        >
                            <h2>{quiz.title}</h2>

                            <p>{quiz.description}</p>

                            <button
                                onClick={() => {
                                    setSelectedQuiz(quiz);
                                    setMessage("");
                                }}
                            >
                                Start Quiz
                            </button>

                            <hr />
                        </div>
                    ))}
                </>
            )}

            {selectedQuiz && (
                <div className="quiz-card">

                    <h2>{selectedQuiz.title}</h2>

                    {selectedQuiz.questions.map(
                        (question, index) => (
                            <div key={question._id}>

                                <h3>
                                    {index + 1}.{" "}
                                    {question.question}
                                </h3>

                                {question.options.map(
                                    (option) => (
                                        <div key={option}>

                                            <label>
                                                <input
                                                    type="radio"
                                                    name={question._id}
                                                    value={option}
                                                    onChange={() =>
                                                        handleAnswerChange(
                                                            question._id,
                                                            option
                                                        )
                                                    }
                                                />

                                                {" "}
                                                {option}
                                            </label>

                                        </div>
                                    )
                                )}

                                <br />

                            </div>
                        )
                    )}

                    <button onClick={handleSubmitQuiz}>
                        Submit Quiz
                    </button>

                    <br />
                    <br />

                    <button
                        onClick={() => {
                            setSelectedQuiz(null);
                            setAnswers({});
                        }}
                    >
                        Back to Quizzes
                    </button>

                </div>
            )}

        </div>
    );
};

export default Quizzes;