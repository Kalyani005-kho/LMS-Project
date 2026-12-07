import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Certificates = () => {
    const navigate = useNavigate();
    const [certificates, setCertificates] = useState([]);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchCertificates = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get(
                    "/certificates/my",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setCertificates(response.data);
            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    "Failed to load certificates"
                );
            }
        };

        fetchCertificates();
    }, []);

    return (
        <div>
            <h1>My Certificates</h1>
            <button onClick={() => navigate("/dashboard")}>
                Back to Dashboard
            </button>

            <br />
            <br />

            {message && <p>{message}</p>}

            {certificates.length === 0 && !message && (
                <p>No certificates available.</p>
            )}

            {certificates.map((certificate) => (
                <div key={certificate._id}>
                    <h2>
                        {certificate.course.title}
                    </h2>

                    <p>
                        Congratulations! You have successfully
                        completed the course.
                    </p>

                    <p>
                        <strong>Certificate ID:</strong>{" "}
                        {certificate.certificateId}
                    </p>

                    <p>
                        <strong>Student:</strong>{" "}
                        {certificate.student.name}
                    </p>

                    <p>
                        <strong>Issued Date:</strong>{" "}
                        {new Date(
                            certificate.issuedAt
                        ).toLocaleDateString()}
                    </p>

                    <p>
                        <strong>Status:</strong> Completed
                    </p>

                    <hr />
                </div>
            ))}
        </div>
    );
};

export default Certificates;