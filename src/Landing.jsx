
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Landing.css";

const API = "https://campushub-backend-5dea.onrender.com";

function Landing() {
    const [clubs, setClubs] = useState([]);
    const [events, setEvents] = useState([]);
    const [loadingClubs, setLoadingClubs] = useState(true);
    const [loadingEvents, setLoadingEvents] = useState(true);

    useEffect(() => {
        fetchClubs();
        fetchEvents();
    }, []);

    const fetchClubs = async () => {
        try {
            const res = await axios.get(`${API}/club/allClub`);
            setClubs(res.data.clubs || []);
        } catch (error) {
            console.log("Club Fetch Error:", error);
        } finally {
            setLoadingClubs(false);
        }
    };

    const fetchEvents = async () => {
        try {
            const res = await axios.get(`${API}/api/allEvent`);

            const eventList = Array.isArray(res.data) ? res.data : [];

            const upcomingEvents = eventList
                .filter(event => event.status === "upcoming")
                .sort((a, b) => new Date(a.eventDate) - new Date(b.eventDate));

            setEvents(upcomingEvents);
        } catch (error) {
            console.log("Event Fetch Error:", error);
        } finally {
            setLoadingEvents(false);
        }
    };

    const getClubImage = (image) => {
        if (!image) return "";

        if (image.startsWith("http")) return image;

        if (image.startsWith("/")) return `${API}${image}`;

        return `${API}/clubs/${image}`;
    };

    const getEventImage = (image) => {
        if (!image) return "";

        if (image.startsWith("http")) return image;

        if (image.startsWith("/")) return `${API}${image}`;

        return `${API}/events/${image}`;
    };

    const formatDate = (date) => {
        if (!date) return "Date not available";

        return new Date(`${date}T00:00:00`).toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "short",
                year: "numeric"
            }
        );
    };

    return (
        <div className="landing-page">

            {/* NAVBAR */}
            <nav className="landing-navbar">
                <Link to="/" className="landing-logo">
                    <img
                        src="/logo.png"
                        alt="CampusHub Logo"
                        className="header-logo"
                    />
                </Link>

                <div className="landing-nav-links">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#clubs">Clubs</a>
                    <a href="#events">Events</a>
                </div>

                <div className="landing-nav-buttons">
                    <Link to="/login" className="nav-login">
                        Login
                    </Link>

                    <Link to="/register" className="nav-register">
                        Register
                    </Link>
                </div>
            </nav>

            {/* HERO SECTION */}
            <section className="landing-hero" id="home">

                <div className="hero-content">
                    <span className="hero-tag">
                        ✨ Welcome to Campus Connect
                    </span>

                    <h1>
                        Discover Your Campus.
                        <span> Connect. Create. Grow.</span>
                    </h1>

                    <p>
                        Campus Connect is a platform that brings students,
                        faculty, clubs and campus events together in one place.
                        Explore opportunities, connect with communities and
                        make your college journey more exciting.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/register" className="hero-primary-btn">
                            Get Started <span>→</span>
                        </Link>

                        <a href="#about" className="hero-secondary-btn">
                            Explore Campus
                        </a>
                    </div>

                    <div className="hero-stats">
                        <div>
                            <h3>{clubs.length}+</h3>
                            <p>Active Clubs</p>
                        </div>

                        <div>
                            <h3>{events.length}+</h3>
                            <p>Upcoming Events</p>
                        </div>

                        <div>
                            <h3>One</h3>
                            <p>Connected Campus</p>
                        </div>
                    </div>
                </div>

                <div className="hero-login-card">
                    <div className="hero-card-icon">🎓</div>

                    <h2>Your Campus Journey Starts Here</h2>

                    <p>
                        Sign in to discover clubs, participate in events
                        and connect with your campus community.
                    </p>

                    <Link to="/login" className="hero-card-login">
                        Login to Your Account →
                    </Link>

                    <div className="hero-card-divider">
                        <span>New to Campus Connect?</span>
                    </div>

                    <Link to="/register" className="hero-card-register">
                        Create an Account
                    </Link>
                </div>

                <div className="hero-decoration hero-decoration-one"></div>
                <div className="hero-decoration hero-decoration-two"></div>
            </section>

            {/* ABOUT SECTION */}
            <section className="landing-about" id="about">

                <div className="section-heading">
                    <span>ABOUT US</span>
                    <h2>Everything Happening on Campus, One Place</h2>
                    <p>
                        A smarter way to stay connected with your college
                        community.
                    </p>
                </div>

                <div className="about-content">
                    <div className="about-image">
                        <div className="about-image-overlay">
                            <span>🎓</span>
                            <h3>Learn. Participate. Achieve.</h3>
                        </div>
                    </div>

                    <div className="about-text">
                        <h2>Welcome to Campus Connect</h2>

                        <p>
                            Campus Connect is designed to make campus life
                            easier and more engaging. It provides a common
                            platform where students can explore clubs,
                            discover upcoming events and participate in
                            activities.
                        </p>

                        <p>
                            Students can connect with other members, join
                            communities and stay updated. Faculty members
                            and administrators can manage campus activities
                            and events efficiently.
                        </p>

                        <div className="about-features">
                            <div>✓ Explore different clubs</div>
                            <div>✓ Discover campus events</div>
                            <div>✓ Connect with students</div>
                            <div>✓ Participate in activities</div>
                        </div>

                        <Link to="/register" className="about-btn">
                            Join Our Community →
                        </Link>
                    </div>
                </div>
            </section>

            {/* CLUB SECTION */}
            <section className="landing-clubs" id="clubs">

                <div className="section-heading">
                    <span>OUR COMMUNITY</span>
                    <h2>Explore Our Clubs</h2>
                    <p>
                        Find your passion, develop your skills and become
                        part of something amazing.
                    </p>
                </div>

                {loadingClubs ? (
                    <div className="loading-message">
                        Loading clubs...
                    </div>
                ) : clubs.length === 0 ? (
                    <div className="empty-message">
                        No clubs are available at the moment.
                    </div>
                ) : (
                    <div className="landing-card-grid">
                        {clubs.slice(0, 6).map((club) => (
                            <div className="landing-club-card" key={club._id}>

                                <div className="club-card-image">
                                    {club.image ? (
                                        <img
                                            src={getClubImage(club.image)}
                                            alt={club.clubName}
                                            onError={(e) => {
                                                e.target.style.display = "none";
                                            }}
                                        />
                                    ) : (
                                        <div className="image-placeholder">
                                            🎯
                                        </div>
                                    )}

                                    <span className="club-category">
                                        {club.category}
                                    </span>
                                </div>

                                <div className="club-card-content">
                                    <h3>{club.clubName}</h3>

                                    <p>
                                        {club.description?.length > 115
                                            ? club.description.substring(0, 115) + "..."
                                            : club.description}
                                    </p>

                                    <div className="club-card-bottom">
                                        <span>
                                            👥 {club.members?.length || 0} Members
                                        </span>

                                        <Link to="/login">
                                            Explore →
                                        </Link>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
                )}

                <div className="section-bottom-link">
                    <Link to="/login">
                        Login to Explore All Clubs →
                    </Link>
                </div>
            </section>

            {/* EVENTS SECTION */}
            <section className="landing-events" id="events">

                <div className="section-heading">
                    <span>WHAT'S HAPPENING</span>
                    <h2>Upcoming Campus Events</h2>
                    <p>
                        Stay updated and never miss an opportunity
                        to learn, participate and enjoy.
                    </p>
                </div>

                {loadingEvents ? (
                    <div className="loading-message">
                        Loading events...
                    </div>
                ) : events.length === 0 ? (
                    <div className="empty-message">
                        No upcoming events available right now.
                    </div>
                ) : (
                    <div className="landing-card-grid">
                        {events.slice(0, 6).map((event) => (
                            <div className="landing-event-card" key={event._id}>

                                <div className="event-card-image">
                                    {event.image ? (
                                        <img
                                            src={getEventImage(event.image)}
                                            alt={event.title}
                                            onError={(e) => {
                                                e.target.style.display = "none";
                                            }}
                                        />
                                    ) : (
                                        <div className="image-placeholder">
                                            📅
                                        </div>
                                    )}

                                    <span className="event-type">
                                        {event.category || "Campus Event"}
                                    </span>
                                </div>

                                <div className="event-card-content">

                                    <div className="event-date">
                                        📅 {formatDate(event.eventDate)}
                                    </div>

                                    <h3>{event.title}</h3>

                                    <p>
                                        {event.description?.length > 110
                                            ? event.description.substring(0, 110) + "..."
                                            : event.description}
                                    </p>

                                    <div className="event-details">
                                        <span>📍 {event.venue || "Campus"}</span>
                                        <span>🕒 {event.startTime || "Time TBA"}</span>
                                    </div>

                                    <Link to="/login" className="event-register-btn">
                                        Login to Register →
                                    </Link>

                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="section-bottom-link">
                    <Link to="/login">
                        Login to Explore All Events →
                    </Link>
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="landing-cta">
                <div>
                    <span>BE PART OF THE COMMUNITY</span>
                    <h2>Make Your Campus Life More Meaningful.</h2>
                    <p>
                        Join Campus Connect and explore everything
                        your college community has to offer.
                    </p>
                </div>

                <Link to="/register">
                    Join Campus Connect →
                </Link>
            </section>

            {/* FOOTER */}
            <footer className="landing-footer">

                <div className="footer-main">

                    <div className="footer-brand">
                        <div className="landing-logo">
                            <div className="logo-icon">C</div>
                            <span>Campus<span>Connect</span></span>
                        </div>

                        <p>
                            Connecting students, clubs and campus events
                            through one unified platform.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h3>Quick Links</h3>
                        <a href="#home">Home</a>
                        <a href="#about">About Us</a>
                        <a href="#clubs">Clubs</a>
                        <a href="#events">Events</a>
                    </div>

                    <div className="footer-links">
                        <h3>Account</h3>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </div>

                    <div className="footer-links">
                        <h3>Explore</h3>
                        <p>Student Community</p>
                        <p>College Clubs</p>
                        <p>Campus Activities</p>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>© {new Date().getFullYear()} Campus Connect. All rights reserved.</p>
                    <p>Designed for a connected campus ❤️</p>
                </div>

            </footer>

        </div>
    );
}

export default Landing;
