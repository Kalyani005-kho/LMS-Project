import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Login = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setMessage("");

        if (!email || !password) {
            setMessage("Please enter your email and password.");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            setMessage("Login successful!");

            setTimeout(() => {
                navigate("/dashboard");
            }, 500);

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Login failed. Please check your email and password."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            {/* Decorative Background */}
            <div className="login-decoration decoration-one"></div>
            <div className="login-decoration decoration-two"></div>
            <div className="login-decoration decoration-three"></div>


            {/* Login Card */}
            <div className="login-card">

                {/* Logo */}
                <div className="login-logo">
                    🎓
                </div>


                {/* Heading */}
                <div className="login-heading">

                    <h1>Welcome Back!</h1>

                    <p>
                        Sign in to continue your learning journey
                    </p>

                </div>


                {/* Form */}
                <form
                    className="login-form"
                    onSubmit={handleLogin}
                >

                    {/* Email */}
                    <div className="login-field">

                        <label htmlFor="email">
                            Email Address
                        </label>

                        <div className="login-input-wrapper">

                            <span className="input-icon">
                                ✉
                            </span>

                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                            />

                        </div>

                    </div>


                    {/* Password */}
                    <div className="login-field">

                        <label htmlFor="password">
                            Password
                        </label>

                        <div className="login-input-wrapper">

                            <span className="input-icon">
                                🔒
                            </span>

                            <input
                                id="password"
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword ? "🙈" : "👁️"}
                            </button>

                        </div>

                    </div>


                    {/* Message */}
                    {message && (
                        <div
                            className={
                                message === "Login successful!"
                                    ? "login-message login-success"
                                    : "login-message login-error"
                            }
                        >
                            {message}
                        </div>
                    )}


                    {/* Login Button */}
                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="login-spinner"></span>
                                Signing in...
                            </>
                        ) : (
                            <>
                                Sign In
                                <span>→</span>
                            </>
                        )}
                    </button>

                </form>


                {/* Divider */}
                <div className="login-divider">
                    <span>New to LMS?</span>
                </div>


                {/* Register */}
                <button
                    type="button"
                    className="register-button"
                    onClick={() => navigate("/register")}
                >
                    Create New Account
                </button>


                {/* Footer */}
                <p className="login-footer">
                    Learn • Practice • Achieve
                </p>

            </div>

        </div>
    );
};

export default Login;