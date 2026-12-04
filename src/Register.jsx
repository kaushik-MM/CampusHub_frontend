
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./Register.css";

const CapIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M2 8.5 12 3l10 5.5-10 5.5L2 8.5Z" strokeLinejoin="round" />
        <path d="M6 11v5c3.5 3 8.5 3 12 0v-5" strokeLinecap="round" />
        <path d="M22 8.5V15" strokeLinecap="round" />
    </svg>
);

const HomeIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 10.5 12 3l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5.5 9.5V20h13V9.5M9 20v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const UserIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-2a8 8 0 0 1 16 0v2" strokeLinecap="round" />
    </svg>
);

const EyeIcon = ({ show }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        {show ? (
            <>
                <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" strokeLinecap="round" />
                <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c5 0 8.5 4.5 9 7-.2 1-1 2.3-2.1 3.4M6.2 6.2C3.9 7.7 2.4 10 2 12c.5 2.5 4 7 10 7 1.1 0 2.1-.2 3-.5" strokeLinecap="round" strokeLinejoin="round" />
            </>
        ) : (
            <>
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" strokeLinejoin="round" />
                <circle cx="12" cy="12" r="3" />
            </>
        )}
    </svg>
);

const MailIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const LockIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="10" width="16" height="11" rx="3" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" strokeLinecap="round" />
    </svg>
);

const PhoneIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
        <path d="M10 18h4" strokeLinecap="round" />
    </svg>
);

const CalendarIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M16 3v4M8 3v4M3 10h18" strokeLinecap="round" />
    </svg>
);

const SparkIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" strokeLinejoin="round" />
        <path d="m19 16 1 2.5 2.5 1-2.5 1L19 24l-1-2.5-2.5-1 2.5-1L19 16Z" strokeLinejoin="round" />
    </svg>
);

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        yearOfJoining: "",
        role: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const showAlert = (icon, title, text) => {
        return Swal.fire({
            icon,
            title,
            text,
            confirmButtonText: "Got it",
            customClass: {
                popup: "campus-alert",
                title: "campus-alert-title",
                htmlContainer: "campus-alert-text",
                confirmButton: "campus-alert-button",
                icon: "campus-alert-icon",
            },
            buttonsStyling: false,
            showClass: {
                popup: "swal2-show campus-alert-show",
            },
            hideClass: {
                popup: "swal2-hide campus-alert-hide",
            },
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (formData.password.length < 6) {
            showAlert(
                "warning",
                "Weak Password",
                "Password must contain at least 6 characters."
            );
            return;
        }

        setLoading(true);

        try {
            const res = await axios.post(
                "https://campushub-backend-5dea.onrender.com/api/createUser",
                formData
            );

            await showAlert(
                "success",
                "Account Created!",
                res.data.message ||
                    "Welcome to CampusConnect! Your registration was successful."
            );

            setFormData({
                name: "",
                email: "",
                password: "",
                phone: "",
                yearOfJoining: "",
                role: "",
            });

            navigate("/login");

        } catch (err) {
            showAlert(
                "error",
                "Registration Failed",
                err.response?.data?.message ||
                    "Something went wrong. Please check your details and try again."
            );

            console.error("Registration error:", err);

        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="register-page">

            {/* Background effects */}
            <div className="register-bg-grid"></div>
            <div className="register-bg-glow register-glow-one"></div>
            <div className="register-bg-glow register-glow-two"></div>

            {/* TOP NAVIGATION */}
            <nav className="register-topbar">
                <Link to="/" className="register-home-btn">
                    <HomeIcon />
                    <span>Back to Home</span>
                </Link>

                <Link to="/" className="register-top-brand">
                    <span className="top-brand-icon">
                        <CapIcon />
                    </span>
                    <span>
                        Campus<span>Connect</span>
                    </span>
                </Link>
            </nav>

            {/* MAIN REGISTER LAYOUT */}
            <section className="register-shell">

                {/* LEFT BRAND PANEL */}
                <aside className="register-brand">

                    <div className="brand-content">

                        <div className="brand-eyebrow">
                            <span className="brand-live-dot"></span>
                            YOUR CAMPUS. YOUR COMMUNITY.
                        </div>

                        <h2>
                            Build your future.
                            <span>Connect with possibilities.</span>
                        </h2>

                        <p className="brand-description">
                            Your campus life deserves more than just classrooms.
                            Discover communities, connect with people, and find
                            opportunities that make every moment count.
                        </p>

                        {/* Decorative illustration */}
                        <div className="register-visual">

                            <div className="register-ring ring-one"></div>
                            <div className="register-ring ring-two"></div>
                            <div className="register-ring ring-three"></div>

                            <div className="register-visual-center">
                                <CapIcon />
                            </div>

                            <div className="register-floating float-a">
                                <UserIcon />
                            </div>

                            <div className="register-floating float-b">
                                <SparkIcon />
                            </div>

                            <div className="register-floating float-c">
                                <CalendarIcon />
                            </div>

                            <div className="register-floating float-d">
                                <span>✦</span>
                            </div>

                        </div>

                        {/* Feature list */}
                        <div className="brand-features">

                            <div className="brand-feature">
                                <div className="feature-icon">
                                    <UserIcon />
                                </div>
                                <div>
                                    <h3>Connect with people</h3>
                                    <p>Build your campus network.</p>
                                </div>
                            </div>

                            <div className="brand-feature">
                                <div className="feature-icon">
                                    <CalendarIcon />
                                </div>
                                <div>
                                    <h3>Discover communities</h3>
                                    <p>Explore clubs and activities.</p>
                                </div>
                            </div>

                            <div className="brand-feature">
                                <div className="feature-icon">
                                    <SparkIcon />
                                </div>
                                <div>
                                    <h3>Grow together</h3>
                                    <p>Turn ideas into opportunities.</p>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="brand-bottom">
                        <span className="status-dot"></span>
                        Your campus journey starts here.
                    </div>

                    <div className="brand-decoration decoration-one"></div>
                    <div className="brand-decoration decoration-two"></div>
                </aside>

                {/* RIGHT REGISTRATION PANEL */}
                <section className="register-main">

                    <div className="register-card">

                        {/* Mobile brand */}
                        <Link to="/" className="register-mobile-logo">
                            <span className="mobile-logo-icon">
                                <CapIcon />
                            </span>
                            Campus<span>Connect</span>
                        </Link>

                        {/* Form heading */}
                        <div className="register-heading">

                            <div className="register-heading-icon">
                                <UserIcon />
                            </div>

                            <span className="heading-tag">
                                GET STARTED TODAY
                            </span>

                            <h1>Create your account</h1>

                            <p>
                                Join your campus community and explore
                                endless opportunities.
                            </p>
                        </div>

                        {/* Form */}
                        <form className="register-form" onSubmit={handleSubmit}>

                            {/* Name */}
                            <div className="register-field">
                                <label htmlFor="name">Full name</label>

                                <div className="register-input-box">
                                    <UserIcon />
                                    <input
                                        id="name"
                                        type="text"
                                        name="name"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        autoComplete="name"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="register-field">
                                <label htmlFor="email">Email address</label>

                                <div className="register-input-box">
                                    <MailIcon />
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        autoComplete="email"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="register-field">
                                <label htmlFor="password">Password</label>

                                <div className="register-input-box register-password">
                                    <LockIcon />

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Create a password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        autoComplete="new-password"
                                        minLength={6}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="register-password-toggle"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        <EyeIcon show={showPassword} />
                                    </button>
                                </div>

                                <span className="register-field-hint">
                                    Use at least 6 characters.
                                </span>
                            </div>

                            {/* Phone + Joining year */}
                            <div className="register-row">

                                <div className="register-field">
                                    <label htmlFor="phone">Phone number</label>

                                    <div className="register-input-box">
                                        <PhoneIcon />
                                        <input
                                            id="phone"
                                            type="tel"
                                            name="phone"
                                            placeholder="Phone number"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            autoComplete="tel"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="register-field">
                                    <label htmlFor="yearOfJoining">Joining year</label>

                                    <div className="register-input-box">
                                        <CalendarIcon />
                                        <input
                                            id="yearOfJoining"
                                            type="number"
                                            name="yearOfJoining"
                                            placeholder="e.g. 2026"
                                            value={formData.yearOfJoining}
                                            onChange={handleChange}
                                            min="1900"
                                            max="2100"
                                            required
                                        />
                                    </div>
                                </div>

                            </div>

                            {/* Role */}
                            <div className="register-field">
                                <label htmlFor="role">Account role</label>

                                <div className="register-input-box register-select-box">
                                    <UserIcon />

                                    <select
                                        id="role"
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="" disabled>
                                            Select your account role
                                        </option>
                                        <option value="student">Student</option>
                                        <option value="faculty">Faculty</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="register-button"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="register-spinner"></span>
                                        Creating account...
                                    </>
                                ) : (
                                    <>
                                        Create account
                                        <span className="register-button-arrow">→</span>
                                    </>
                                )}
                            </button>

                            <p className="register-terms">
                                By creating an account, you agree to use
                                CampusConnect responsibly.
                            </p>

                        </form>

                        {/* Footer */}
                        <div className="register-footer">
                            <span>Already have an account?</span>
                            <Link to="/login">Sign in <span>↗</span></Link>
                        </div>

                    </div>

                    <div className="register-copyright">
                        © {new Date().getFullYear()} CampusConnect
                        <span>•</span>
                        Built for campus communities
                    </div>

                </section>

            </section>
        </main>
    );
}

export default Register;
