
import { Link } from "react-router-dom";
import { useState } from "react";
// import Header from "../Header";
import "./AdminLanding.css";

function AdminLanding() {
    const [name] = useState(localStorage.getItem("name") || "Admin");

    const firstName = name.trim().split(" ")[0];

    const dashboardItems = [
        {
            title: "All Students",
            description: "View and manage student accounts.",
            icon: "🎓",
            link: "/allStudent",
            color: "blue"
        },
        {
            title: "All Faculty",
            description: "Manage faculty details and accounts.",
            icon: "👨‍🏫",
            link: "/allFaculty",
            color: "purple"
        },
        {
            title: "Create Event",
            description: "Publish a new campus event.",
            icon: "✦",
            link: "/eventCreate",
            color: "orange"
        },
        {
            title: "All Events",
            description: "Explore and manage campus events.",
            icon: "📅",
            link: "/allEvent",
            color: "green"
        }
    ];

    return (
        <div className="admin-dashboard">
            

            <main className="admin-main">
                <section className="admin-welcome">
                    <div className="welcome-content">
                        <span className="welcome-label">
                            <span className="welcome-dot"></span>
                            ADMIN CONTROL CENTER
                        </span>

                        <h1>
                            Welcome back, <span>{firstName}!</span>
                        </h1>

                        <p>
                            Manage your campus community, organize events,
                            and keep everything running smoothly.
                        </p>

                        <Link to="/allEvent" className="welcome-button">
                            Explore Events <span>→</span>
                        </Link>
                    </div>

                    <div className="welcome-graphic" aria-hidden="true">
                        <div className="graphic-orbit orbit-one"></div>
                        <div className="graphic-orbit orbit-two"></div>
                        <div className="graphic-center">A</div>
                        <div className="graphic-star star-one">✦</div>
                        <div className="graphic-star star-two">✧</div>
                    </div>
                </section>

                <section className="admin-section">
                    <div className="section-heading">
                        <div>
                            <span className="section-eyebrow">WORKSPACE</span>
                            <h2>Dashboard Overview</h2>
                            <p>Everything you need, all in one place.</p>
                        </div>

                        <span className="admin-role-badge">
                            <span></span> Administrator
                        </span>
                    </div>

                    <div className="admin-card-grid">
                        {dashboardItems.map((item) => (
                            <Link
                                to={item.link}
                                className="admin-action-card"
                                key={item.title}
                            >
                                <div className={`action-icon ${item.color}`}>
                                    {item.icon}
                                </div>

                                <div className="action-card-content">
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>

                                <div className="action-arrow">↗</div>
                            </Link>
                        ))}
                    </div>
                </section>

                <section className="admin-bottom-panel">
                    <div className="bottom-panel-icon">✦</div>

                    <div>
                        <h3>Your campus, your command center.</h3>
                        <p>
                            Keep student records organized and campus events
                            accessible from one dashboard.
                        </p>
                    </div>

                    <Link to="/eventCreate" className="panel-link">
                        Create an event <span>→</span>
                    </Link>
                </section>

                <footer className="admin-footer">
                    <span>Campus Administration</span>
                    <span>Dashboard · Admin Portal</span>
                </footer>
            </main>
        </div>
    );
}

export default AdminLanding;
