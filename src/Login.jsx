
import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

// Graduation Cap Icon
const CapIcon = () => (
    <svg viewBox="0 0 24 24" fill="none">
        <path
            d="M3 10L12 4L21 10L12 16L3 10Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
        />
        <path
            d="M7 13V17C10 20 14 20 17 17V13"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
        />
        <path
            d="M21 10V16"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
        />
    </svg>
);

// Home Icon
const HomeIcon = () => (
    <svg viewBox="0 0 24 24" fill="none">
        <path
            d="M3 10.5L12 3L21 10.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M5.5 9V20H18.5V9M9 20V14H15V20"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

// Eye Icon
const EyeIcon = ({ show }) => (
    <svg viewBox="0 0 24 24" fill="none">
        {show ? (
            <>
                <path
                    d="M3 3L21 21"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                />
                <path
                    d="M10.6 10.6A2 2 0 0013.4 13.4"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                />
                <path
                    d="M9.9 5.2A10.8 10.8 0 0112 5C17.5 5 21 12 21 12A16 16 0 0117.9 15.9M6.2 6.2C3.9 7.7 2 12 2 12s3.5 7 10 7a10 10 0 004-.8"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </>
        ) : (
            <>
                <path
                    d="M2 12S5.5 5 12 5s10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                />
                <circle
                    cx="12"
                    cy="12"
                    r="3"
                    stroke="currentColor"
                    strokeWidth="1.7"
                />
            </>
        )}
    </svg>
);

function Login({ handleIsLoggedin, handleRole }) {

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    // CLEAR PREVIOUS USER SESSION WHEN OPENING LOGIN
    useEffect(() => {

        localStorage.removeItem("userid");
        localStorage.removeItem("name");
        localStorage.removeItem("role");
        localStorage.removeItem("user");
        localStorage.removeItem("token");

        handleIsLoggedin(false);
        handleRole("");

    }, [handleIsLoggedin, handleRole]);

    // INPUT CHANGE
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // LOGIN SUBMIT
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (loading) return;

        setLoading(true);

        try {

            const res = await axios.post(
                "https://campushub-backend-5dea.onrender.com/api/loginUser",
                formData
            );

            if (res.data.message) {
                alert(res.data.message);
                return;
            }

            const user = res.data;

            if (
                !user._id ||
                !["admin", "faculty", "student"].includes(
                    user.role?.toLowerCase()
                )
            ) {
                alert("Unable to log in. Please try again.");
                return;
            }

            const role = user.role.toLowerCase();

            // CLEAR OLD SESSION BEFORE SAVING NEW USER
            localStorage.removeItem("userid");
            localStorage.removeItem("name");
            localStorage.removeItem("role");
            localStorage.removeItem("user");
            localStorage.removeItem("token");

            // SAVE CURRENT USER
            localStorage.setItem("userid", user._id);
            localStorage.setItem("name", user.name || "");
            localStorage.setItem("role", role);
            localStorage.setItem("user", JSON.stringify(user));

            // UPDATE LOGIN STATE
            handleIsLoggedin(true);
            handleRole(role);

            // REDIRECT ACCORDING TO ROLE
            if (role === "admin") {
                navigate("/admin");
            }
            else if (role === "faculty") {
                navigate("/faculty");
            }
            else {
                navigate("/student");
            }

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Login failed. Please check your email and password."
            );

        } finally {

            setLoading(false);
        }
    };

    return (

        <main className="login-page">

            {/* BACKGROUND EFFECTS */}
            <div className="login-bg-glow login-glow-one"></div>
            <div className="login-bg-glow login-glow-two"></div>
            <div className="login-bg-grid"></div>

            {/* TOP NAVIGATION */}
            <nav className="login-topbar">

                <Link to="/" className="login-home-btn">
                    <HomeIcon />
                    <span>Back to Home</span>
                </Link>

                <div className="login-top-brand">

                    <div className="top-brand-icon">
                        <CapIcon />
                    </div>

                    <span>
                        Campus<span>Connect</span>
                    </span>

                </div>

            </nav>

            {/* MAIN CONTENT */}
            <div className="login-layout">

                {/* LEFT SIDE */}
                <section className="login-showcase">

                    <div className="showcase-content">

                        <div className="showcase-badge">
                            <span className="badge-dot"></span>
                            YOUR CAMPUS. YOUR COMMUNITY.
                        </div>

                        <h1>
                            Where campus life
                            <br />
                            <span>comes together.</span>
                        </h1>

                        <p className="showcase-description">
                            One place to connect with people, discover clubs,
                            share ideas, and make your college experience
                            unforgettable.
                        </p>

                        {/* ILLUSTRATION */}
                        <div className="campus-illustration">

                            <div className="illustration-orbit orbit-large"></div>
                            <div className="illustration-orbit orbit-small"></div>

                            <div className="illustration-center">
                                <CapIcon />
                            </div>

                            <div className="floating-icon float-one">
                                <span>✦</span>
                            </div>

                            <div className="floating-icon float-two">
                                <span>⌘</span>
                            </div>

                            <div className="floating-icon float-three">
                                <span>↗</span>
                            </div>

                            <div className="floating-icon float-four">
                                <span>✧</span>
                            </div>

                            <div className="illustration-caption">
                                <span className="caption-line"></span>
                                <span>Connect · Explore · Grow</span>
                            </div>

                        </div>

                        <div className="showcase-bottom">

                            <div className="showcase-mini-item">

                                <div className="mini-icon">01</div>

                                <div>
                                    <strong>Connect</strong>
                                    <span>Meet your community</span>
                                </div>

                            </div>

                            <div className="showcase-mini-item">

                                <div className="mini-icon">02</div>

                                <div>
                                    <strong>Discover</strong>
                                    <span>Explore campus clubs</span>
                                </div>

                            </div>

                            <div className="showcase-mini-item">

                                <div className="mini-icon">03</div>

                                <div>
                                    <strong>Participate</strong>
                                    <span>Be part of something</span>
                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/* RIGHT SIDE - LOGIN */}
                <section className="login-form-section">

                    <div className="login-card">

                        <div className="login-card-brand">

                            <div className="login-card-logo">
                                <CapIcon />
                            </div>

                            <span>Campus Connect</span>

                        </div>

                        <div className="login-heading">

                            <div className="login-welcome-label">
                                WELCOME BACK
                            </div>

                            <h2>Sign in to your account</h2>

                            <p>
                                Enter your credentials to access your campus.
                            </p>

                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="login-form"
                            autoComplete="off"
                        >

                            {/* EMAIL */}
                            <div className="login-field">

                                <label htmlFor="email">
                                    Email address
                                </label>

                                <div className="login-input-wrapper">

                                    <svg viewBox="0 0 24 24" fill="none">
                                        <rect
                                            x="3"
                                            y="5"
                                            width="18"
                                            height="14"
                                            rx="3"
                                            stroke="currentColor"
                                            strokeWidth="1.7"
                                        />

                                        <path
                                            d="M4 7L12 13L20 7"
                                            stroke="currentColor"
                                            strokeWidth="1.7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>

                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        placeholder="name@college.edu"
                                        value={formData.email}
                                        onChange={handleChange}
                                        autoComplete="off"
                                        required
                                    />

                                </div>

                            </div>

                            {/* PASSWORD */}
                            <div className="login-field">

                                <div className="password-label-row">

                                    <label htmlFor="password">
                                        Password
                                    </label>

                                </div>

                                <div className="login-input-wrapper">

                                    <svg viewBox="0 0 24 24" fill="none">
                                        <rect
                                            x="4"
                                            y="10"
                                            width="16"
                                            height="11"
                                            rx="3"
                                            stroke="currentColor"
                                            strokeWidth="1.7"
                                        />

                                        <path
                                            d="M8 10V7a4 4 0 018 0v3"
                                            stroke="currentColor"
                                            strokeWidth="1.7"
                                            strokeLinecap="round"
                                        />
                                    </svg>

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        autoComplete="new-password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="login-password-toggle"
                                        onClick={() =>
                                            setShowPassword((prev) => !prev)
                                        }
                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                    >
                                        <EyeIcon show={showPassword} />
                                    </button>

                                </div>

                            </div>

                            {/* SUBMIT */}
                            <button
                                type="submit"
                                className="login-submit-btn"
                                disabled={loading}
                            >

                                <span>
                                    {loading ? "Signing you in..." : "Sign In"}
                                </span>

                                {!loading && (
                                    <span className="login-arrow">→</span>
                                )}

                            </button>

                        </form>

                        <div className="login-divider">
                            <span>OR</span>
                        </div>

                        <div className="login-register">

                            <p>Don't have an account yet?</p>

                            <Link to="/register">
                                Create an account <span>↗</span>
                            </Link>

                        </div>

                        <div className="login-card-footer">

                            <span className="footer-secure-dot"></span>

                            Secure access to your campus community

                        </div>

                    </div>

                </section>

            </div>

            {/* FOOTER */}
            <footer className="login-page-footer">

                <span>
                    © {new Date().getFullYear()} Campus Connect
                </span>

                <span>
                    Made for campus communities.
                </span>

            </footer>

        </main>
    );
}

export default Login;
