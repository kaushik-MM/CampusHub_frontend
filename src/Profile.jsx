
import "./Profile.css";

function Profile() {

    const user = JSON.parse(localStorage.getItem("user")) || {};

    const getInitial = () => {
        return user.name?.charAt(0)?.toUpperCase() || "U";
    };

    return (

        <div className="profile-page">

            <div className="profile-container">

                {/* PROFILE BANNER */}

                <div className="profile-banner">

                    <div className="banner-content">
                        <span className="banner-tag">
                            CAMPUS CONNECT
                        </span>

                        <h1>My Profile</h1>

                        <p>
                            Manage and view your personal account information.
                        </p>
                    </div>

                    <div className="banner-decoration circle-one"></div>
                    <div className="banner-decoration circle-two"></div>

                </div>


                {/* PROFILE HEADER */}

                <div className="profile-header">

                    <div className="profile-avatar">
                        {getInitial()}
                    </div>

                    <div className="profile-user-details">

                        <h2>{user.name || "User Name"}</h2>

                        <p>{user.email || "No email available"}</p>

                        <div className="profile-badges">

                            <span className="role-badge">
                                {user.role || "User"}
                            </span>

                            <span className={`status-badge ${
                                user.status?.toLowerCase() === "active"
                                    ? "status-active"
                                    : "status-inactive"
                            }`}>
                                <span className="status-dot"></span>
                                {user.status || "Unknown"}
                            </span>

                        </div>

                    </div>

                </div>


                {/* PROFILE CONTENT */}

                <div className="profile-content">

                    <div className="profile-section-heading">

                        <div>
                            <h3>Personal Information</h3>
                            <p>Your registered account details</p>
                        </div>

                        <span className="section-icon">♙</span>

                    </div>


                    <div className="profile-information-grid">

                        {/* NAME */}

                        <div className="profile-info-card">

                            <div className="info-icon blue-icon">
                                ♙
                            </div>

                            <div className="info-text">
                                <span>Full Name</span>
                                <strong>{user.name || "Not provided"}</strong>
                            </div>

                        </div>


                        {/* EMAIL */}

                        <div className="profile-info-card">

                            <div className="info-icon purple-icon">
                                ✉
                            </div>

                            <div className="info-text">
                                <span>Email Address</span>
                                <strong>{user.email || "Not provided"}</strong>
                            </div>

                        </div>


                        {/* PHONE */}

                        <div className="profile-info-card">

                            <div className="info-icon green-icon">
                                ☎
                            </div>

                            <div className="info-text">
                                <span>Phone Number</span>
                                <strong>{user.phone || "Not provided"}</strong>
                            </div>

                        </div>


                        {/* ROLE */}

                        <div className="profile-info-card">

                            <div className="info-icon orange-icon">
                                ♧
                            </div>

                            <div className="info-text">
                                <span>Account Role</span>
                                <strong>{user.role || "Not provided"}</strong>
                            </div>

                        </div>


                        {/* STATUS */}

                        <div className="profile-info-card">

                            <div className="info-icon red-icon">
                                ◉
                            </div>

                            <div className="info-text">
                                <span>Account Status</span>
                                <strong>{user.status || "Not provided"}</strong>
                            </div>

                        </div>


                        {/* JOINING YEAR */}

                        <div className="profile-info-card">

                            <div className="info-icon cyan-icon">
                                ▦
                            </div>

                            <div className="info-text">
                                <span>Year of Joining</span>
                                <strong>
                                    {user.yearOfJoining || "Not provided"}
                                </strong>
                            </div>

                        </div>

                    </div>


                    {/* ACCOUNT FOOTER */}

                    <div className="profile-footer">

                        <div className="footer-icon">
                            ✓
                        </div>

                        <div>
                            <strong>Campus Connect Member</strong>
                            <p>
                                Your account information is displayed here.
                            </p>
                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Profile;
