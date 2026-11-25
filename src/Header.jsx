
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Header.css";

function Header({ role, handleLogin, handleRole }) {

    const navigate = useNavigate();
    const location = useLocation();

    const [menuOpen, setMenuOpen] = useState(false);

    const loggedIn = Boolean(localStorage.getItem("userid"));
    const currentRole = localStorage.getItem("role") || role || "";
    const name = localStorage.getItem("name") || "User";

    const navItems = {

        admin: [
            { label: "Dashboard", path: "/admin", icon: "⌂" },
            { label: "Students", path: "/allStudent", icon: "♙" },
            { label: "Faculty", path: "/allFaculty", icon: "♧" },
            { label: "Create Event", path: "/eventCreate", icon: "+" },
            { label: "All Events", path: "/allEvent", icon: "▦" },
            { label: "All Clubs", path: "/adminAllClub", icon: "♧" }
        ],

        student: [
            { label: "Dashboard", path: "/student", icon: "⌂" },
            { label: "All Events", path: "/allEvent", icon: "▦" },
            { label: "Create Club", path: "/createClub", icon: "+" },
            { label: "All Clubs", path: "/allClub", icon: "♧" },
            { label: "Chat", path: "/student/club-chat", icon: "◉" },
            { label: "All Posts", path: "/allPosts", icon: "◉" },
        ],

        faculty: [
            { label: "Dashboard", path: "/faculty", icon: "⌂" },
            { label: "Students", path: "/allStudent", icon: "♙" },
            { label: "All Events", path: "/allEvent", icon: "▦" }
        ]
    };

    // LOGOUT FUNCTION

    const handleLogout = () => {

        localStorage.removeItem("userid");
        localStorage.removeItem("name");
        localStorage.removeItem("role");

        if (handleLogin) handleLogin(false);
        if (handleRole) handleRole("");

        setMenuOpen(false);
        navigate("/");
    };

    // ROLE-BASED PROFILE NAVIGATION

    const openProfile = () => {

        setMenuOpen(false);

        if (currentRole === "admin") {
            navigate("/adminProfile");
        }
        else if (currentRole === "faculty") {
            navigate("/facultyProfile");
        }
        else if (currentRole === "student") {
            navigate("/studentProfile");
        }
        else {
            navigate("/");
        }
    };

    // HIDE HEADER ON LOGIN AND REGISTER PAGE

    if (
        !loggedIn ||
        location.pathname === "/" ||
        location.pathname === "/register"
    ) {
        return null;
    }

    const links = navItems[currentRole] || [];

    const isActive = (path) => {

        if (path === "/student/club-chat") {
            return location.pathname.startsWith(path);
        }

        return location.pathname === path;
    };

    const dashboardPath =
        currentRole === "admin"
            ? "/admin"
            : currentRole === "faculty"
            ? "/faculty"
            : "/student";

    return (

        <header className="app-header">

            <div className="header-inner">

                {/* LOGO */}

                <Link
                    to={dashboardPath}
                    className="header-brand"
                    onClick={() => setMenuOpen(false)}
                >

                    <div className="brand-symbol">
                        C
                        <span className="brand-dot"></span>
                    </div>

                    <div className="brand-text">

                        <h2>
                            Campus<span>Connect</span>
                        </h2>

                        <small>SMART CAMPUS PORTAL</small>

                    </div>

                </Link>


                {/* DESKTOP NAVIGATION */}

                <nav className="header-nav">

                    {links.map((item) => (

                        <Link
                            key={item.path}
                            to={item.path}
                            className={`header-link ${
                                isActive(item.path) ? "active" : ""
                            }`}
                        >

                            <span className="nav-icon">
                                {item.icon}
                            </span>

                            <span>{item.label}</span>

                        </Link>

                    ))}

                </nav>


                {/* USER SECTION */}

                <div className="header-user">

                    <button
                        type="button"
                        className="header-profile profile-clickable"
                        onClick={openProfile}
                        title="View Profile"
                    >

                        <div className="header-avatar">
                            {name.trim().charAt(0).toUpperCase()}
                        </div>

                        <div className="header-user-info">

                            <strong>{name}</strong>

                            <span>
                                <i></i>
                                {currentRole}
                            </span>

                        </div>

                    </button>


                    {/* LOGOUT */}

                    <button
                        type="button"
                        className="header-logout"
                        onClick={handleLogout}
                    >

                        <span>↗</span>

                        <span className="logout-text">
                            Logout
                        </span>

                    </button>

                </div>


                {/* MOBILE MENU BUTTON */}

                <button
                    className={`mobile-menu-btn ${
                        menuOpen ? "open" : ""
                    }`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >

                    <span></span>
                    <span></span>
                    <span></span>

                </button>

            </div>


            {/* MOBILE NAVIGATION */}

            <div className={`mobile-nav ${menuOpen ? "show" : ""}`}>

                {/* MOBILE PROFILE */}

                <button
                    type="button"
                    className="mobile-user"
                    onClick={openProfile}
                >

                    <div className="header-avatar">
                        {name.trim().charAt(0).toUpperCase()}
                    </div>

                    <div>

                        <strong>{name}</strong>

                        <span>
                            {currentRole} account
                        </span>

                    </div>

                    <span className="mobile-arrow">›</span>

                </button>


                {/* MOBILE NAV LINKS */}

                <div className="mobile-nav-links">

                    {links.map((item) => (

                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setMenuOpen(false)}
                            className={`mobile-nav-link ${
                                isActive(item.path) ? "active" : ""
                            }`}
                        >

                            <span className="nav-icon">
                                {item.icon}
                            </span>

                            {item.label}

                            <span className="mobile-arrow">›</span>

                        </Link>

                    ))}

                </div>


                {/* MOBILE LOGOUT */}

                <button
                    className="mobile-logout"
                    onClick={handleLogout}
                >
                    ↗ Logout from account
                </button>

            </div>

        </header>

    );

}

export default Header;
