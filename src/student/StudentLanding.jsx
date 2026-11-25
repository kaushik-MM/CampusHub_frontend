
import { useNavigate } from "react-router-dom";
import "./StudentLanding.css";

function StudentLanding() {
    const navigate = useNavigate();

    const studentName = localStorage.getItem("name") || "Student";

    const actions = [
        {
            icon: "📅",
            title: "All Events",
            description: "Discover upcoming college events, activities and programs.",
            color: "event",
            path: "/allevent",
            button: "Explore Events"
        },
        {
            icon: "🚀",
            title: "Create Club",
            description: "Start your own club and build an amazing community.",
            color: "create",
            path: "/createclub",
            button: "Create a Club"
        },
        {
            icon: "🌐",
            title: "All Clubs",
            description: "Explore different clubs and join communities you love.",
            color: "clubs",
            path: "/allclub",
            button: "View Clubs"
        },
        {
            icon: "💬",
            title: "Club Chat",
            description: "Share ideas and communicate with your club members.",
            color: "chat",
            path: "/student/club-chat",
            button: "Start Chatting"
        }
    ];

    return (
        <div className="student-home">

            {/* Welcome Section */}
            <section className="student-hero">

                <div className="hero-left">
                    <span className="hero-label">
                        ✨ WELCOME TO CAMPUS CONNECT
                    </span>

                    <h1>
                        Hello, {studentName}!
                        <br />
                        <span>Your Campus. Your Community.</span>
                    </h1>

                    <p>
                        Discover exciting events, connect with like-minded
                        students, join amazing clubs and make your college
                        journey unforgettable.
                    </p>

                    <div className="hero-buttons">
                        <button
                            className="hero-primary-btn"
                            onClick={() => navigate("/allclub")}
                        >
                            Explore Clubs <span>→</span>
                        </button>

                        <button
                            className="hero-secondary-btn"
                            onClick={() => navigate("/allevent")}
                        >
                            Discover Events
                        </button>
                    </div>
                </div>

                <div className="hero-right">
                    <div className="hero-decoration decoration-one"></div>
                    <div className="hero-decoration decoration-two"></div>

                    <div className="hero-art">
                        <span>🎓</span>
                    </div>

                    <div className="hero-floating floating-one">
                        <span>👥</span>
                        <div>
                            <strong>Connect</strong>
                            <small>Meet your community</small>
                        </div>
                    </div>

                    <div className="hero-floating floating-two">
                        <span>⭐</span>
                        <div>
                            <strong>Explore</strong>
                            <small>Discover new interests</small>
                        </div>
                    </div>
                </div>

            </section>


            {/* Dashboard Heading */}
            <section className="student-heading">
                <div>
                    <span className="heading-label">YOUR CAMPUS SPACE</span>
                    <h2>Explore Your Dashboard</h2>
                    <p>Everything you need to stay connected on campus.</p>
                </div>
            </section>


            {/* Quick Navigation Cards */}
            <section className="student-action-grid">

                {actions.map((item, index) => (
                    <div
                        className="student-action-card"
                        key={index}
                        onClick={() => navigate(item.path)}
                    >
                        <div className={`action-icon ${item.color}`}>
                            {item.icon}
                        </div>

                        <div className="action-card-content">
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>

                        <button
                            className="action-link"
                            onClick={(e) => {
                                e.stopPropagation();
                                navigate(item.path);
                            }}
                        >
                            {item.button}
                            <span>→</span>
                        </button>
                    </div>
                ))}

            </section>


            {/* Campus Community Banner */}
            <section className="community-section">

                <div className="community-content">
                    <span>💜 CAMPUS CONNECT COMMUNITY</span>

                    <h2>
                        More than a college.
                        <br />
                        A place to belong.
                    </h2>

                    <p>
                        Build friendships, share your interests,
                        participate in events and create memories
                        with your campus community.
                    </p>

                    <button
                        onClick={() => navigate("/allclub")}
                    >
                        Find Your Community <span>→</span>
                    </button>
                </div>

                <div className="community-illustration">
                    <div className="community-circle">
                        <span>🤝</span>
                    </div>
                    <span className="community-star star-one">✦</span>
                    <span className="community-star star-two">✧</span>
                    <span className="community-star star-three">✦</span>
                </div>

            </section>


            {/* Bottom Info */}
            <section className="student-bottom-grid">

                <div className="bottom-info-card">
                    <div className="bottom-info-icon">🎯</div>
                    <div>
                        <h3>Discover Your Interests</h3>
                        <p>
                            Find clubs and activities that match
                            your passion.
                        </p>
                    </div>
                </div>

                <div className="bottom-info-card">
                    <div className="bottom-info-icon">🤝</div>
                    <div>
                        <h3>Build Connections</h3>
                        <p>
                            Meet students, exchange ideas and
                            grow together.
                        </p>
                    </div>
                </div>

            </section>


            <footer className="student-home-footer">
                <p>
                    © 2026 Campus Connect | Connecting Students, Building Communities.
                </p>
            </footer>

        </div>
    );
}

export default StudentLanding;
