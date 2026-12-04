
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./ViewClubs.css";

const API_URL = "https://campushub-backend-5dea.onrender.com";

function ViewClub() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [club, setClub] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);

    const [hasReported, setHasReported] = useState(false);
    const [showReportForm, setShowReportForm] = useState(false);
    const [reportReason, setReportReason] = useState("");
    const [reportLoading, setReportLoading] = useState(false);

    const currentUserId = localStorage.getItem("userid");
    const currentRole = localStorage.getItem("role");

    const getUserId = (user) => {
        return String(user?._id || user || "");
    };

    const getImageUrl = (image) => {
        if (!image) return "";
        if (image.startsWith("http")) return image;
        return `${API_URL}${image}`;
    };

    // Fetch club details
    const fetchClub = async () => {
        try {
            setLoading(true);

            const response = await axios.get(
                `${API_URL}/club/fetchClub/${id}`,
                {
                    params: {
                        studentId: currentUserId
                    }
                }
            );

            setClub(response.data.club);
            setHasReported(response.data.hasReported || false);

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to load club details"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchClub();
    }, [id]);

    const members = club?.members || [];

    const isMember = members.some(
        (member) =>
            getUserId(member) === String(currentUserId)
    );

    const isOwner =
        getUserId(club?.createdBy) === String(currentUserId);

    // Join Club
    const handleJoinClub = async () => {
        if (!currentUserId) {
            setMessage("Please login first.");
            return;
        }

        try {
            setActionLoading(true);
            setMessage("");

            const response = await axios.post(
                `${API_URL}/club/joinClub/${currentUserId}/${id}`
            );

            setMessage(
                response.data.message || "Joined club successfully"
            );

            await fetchClub();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to join club"
            );
        } finally {
            setActionLoading(false);
        }
    };

    // Leave Club
    const handleLeaveClub = async () => {
        if (!window.confirm(
            "Are you sure you want to leave this club?"
        )) {
            return;
        }

        try {
            setActionLoading(true);
            setMessage("");

            const response = await axios.post(
                `${API_URL}/club/leaveClub/${currentUserId}/${id}`
            );

            setMessage(
                response.data.message || "Left club successfully"
            );

            await fetchClub();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to leave club"
            );
        } finally {
            setActionLoading(false);
        }
    };

    // Report Club
    const handleReportClub = async () => {
        if (!reportReason.trim()) {
            setMessage("Please enter a report reason.");
            return;
        }

        if (reportReason.trim().length > 500) {
            setMessage(
                "Report reason cannot exceed 500 characters."
            );
            return;
        }

        try {
            setReportLoading(true);
            setMessage("");

            const response = await axios.post(
                `${API_URL}/club/reportClub`,
                {
                    clubId: id,
                    studentId: currentUserId,
                    reason: reportReason.trim()
                }
            );

            setHasReported(true);
            setShowReportForm(false);
            setReportReason("");

            setMessage(
                response.data.message ||
                "Club reported successfully."
            );

        } catch (error) {
            const errorMessage =
                error.response?.data?.message ||
                "Unable to report club";

            setMessage(errorMessage);

            if (error.response?.status === 409) {
                setHasReported(true);
                setShowReportForm(false);
            }

        } finally {
            setReportLoading(false);
        }
    };

    // Delete Club
    const handleDeleteClub = async () => {
        const reason = window.prompt(
            "Enter the reason for deleting this club:"
        );

        if (!reason || !reason.trim()) return;

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this club?"
        );

        if (!confirmDelete) return;

        try {
            setActionLoading(true);
            setMessage("");

            const response = await axios.delete(
                `${API_URL}/club/deleteClub/${id}`,
                {
                    data: {
                        reason: reason.trim(),
                        deletedBy: currentUserId
                    }
                }
            );

            setMessage(
                response.data.message ||
                "Club deleted successfully"
            );

            setClub(null);

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to delete club"
            );
        } finally {
            setActionLoading(false);
        }
    };

    // Loading
    if (loading) {
        return (
            <div className="vc-loading">
                <div className="vc-spinner"></div>
                <h3>Loading Club</h3>
                <p>Please wait while we prepare the club details.</p>
            </div>
        );
    }

    // Club Not Found
    if (!club) {
        return (
            <div className="vc-not-found">
                <div className="vc-not-found-icon">!</div>
                <h2>Club Not Found</h2>
                <p>
                    {message || "This club is not available."}
                </p>
                <button onClick={() => navigate(-1)}>
                    ← Go Back
                </button>
            </div>
        );
    }

    return (
        <div className="vc-page">

            {/* Top Navigation */}
            <header className="vc-topbar">

                <button
                    className="vc-back-btn"
                    onClick={() => navigate(-1)}
                >
                    <span>←</span> Back
                </button>

                <div className="vc-brand">
                    <div className="vc-brand-icon">C</div>
                    <span>Campus Connect</span>
                </div>

                <div className="vc-topbar-right">
                    <span className="vc-role-badge">
                        {currentRole || "Guest"}
                    </span>
                </div>

            </header>

            <main className="vc-container">

                {/* Message */}
                {message && (
                    <div className="vc-message">
                        <span>✓</span>
                        <p>{message}</p>

                        <button
                            onClick={() => setMessage("")}
                        >
                            ×
                        </button>
                    </div>
                )}

                {/* Hero Section */}
                <section className="vc-hero">

                    <div className="vc-hero-overlay"></div>

                    <div className="vc-hero-content">

                        <span className="vc-category">
                            ✦ {club.category || "General"}
                        </span>

                        <h1>{club.clubName}</h1>

                        <p>
                            {club.description ||
                                "Discover, connect and participate in campus activities."}
                        </p>

                        <div className="vc-hero-stats">

                            <div className="vc-stat">
                                <div className="vc-stat-icon">♙</div>
                                <div>
                                    <strong>{members.length}</strong>
                                    <span>Club Members</span>
                                </div>
                            </div>

                            <div className="vc-stat-divider"></div>

                            <div className="vc-stat">
                                <div className="vc-stat-icon">✦</div>
                                <div>
                                    <strong>{club.category || "General"}</strong>
                                    <span>Club Category</span>
                                </div>
                            </div>

                        </div>

                    </div>

                    {club.image ? (
                        <div className="vc-hero-image">
                            <img
                                src={getImageUrl(club.image)}
                                alt={club.clubName}
                            />
                        </div>
                    ) : (
                        <div className="vc-hero-placeholder">
                            <span>✦</span>
                            <p>Campus Community</p>
                        </div>
                    )}

                </section>

                {/* Main Layout */}
                <div className="vc-content-grid">

                    {/* LEFT CONTENT */}
                    <div className="vc-main-content">

                        {/* About */}
                        <section className="vc-section">

                            <div className="vc-section-title">
                                <div className="vc-section-icon">✧</div>

                                <div>
                                    <h2>About This Club</h2>
                                    <p>Get to know this community</p>
                                </div>
                            </div>

                            <p className="vc-description">
                                {club.description ||
                                    "No description available."}
                            </p>

                        </section>

                        {/* Rules */}
                        <section className="vc-section">

                            <div className="vc-section-title">
                                <div className="vc-section-icon">☷</div>

                                <div>
                                    <h2>Club Rules</h2>
                                    <p>Guidelines for all members</p>
                                </div>
                            </div>

                            {club.rules ? (
                                <div className="vc-rules">
                                    {club.rules}
                                </div>
                            ) : (
                                <p className="vc-empty">
                                    No rules have been added yet.
                                </p>
                            )}

                        </section>

                        {/* Members */}
                        <section className="vc-section">

                            <div className="vc-section-title vc-members-heading">

                                <div className="vc-section-title-left">
                                    <div className="vc-section-icon">♙</div>

                                    <div>
                                        <h2>Club Members</h2>
                                        <p>Meet the people in this community</p>
                                    </div>
                                </div>

                                <span className="vc-member-count">
                                    {members.length} Members
                                </span>

                            </div>

                            {members.length > 0 ? (
                                <div className="vc-members-grid">

                                    {members.map((member, index) => (

                                        <div
                                            className="vc-member-card"
                                            key={getUserId(member) || index}
                                        >

                                            <div className="vc-member-avatar">
                                                {(member.name || "U")
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>

                                            <div className="vc-member-info">

                                                <h4>
                                                    {member.name || "Student"}
                                                </h4>

                                                <p>
                                                    {member.email || "No email available"}
                                                </p>

                                                {getUserId(member) ===
                                                    getUserId(club.createdBy) && (
                                                        <span className="vc-owner-tag">
                                                            ★ Club Owner
                                                        </span>
                                                    )}

                                            </div>

                                        </div>

                                    ))}

                                </div>
                            ) : (
                                <div className="vc-empty-members">
                                    <span>♙</span>
                                    <p>No members have joined this club yet.</p>
                                </div>
                            )}

                        </section>

                    </div>

                    {/* RIGHT SIDEBAR */}
                    <aside className="vc-sidebar">

                        {/* ACTION CARD */}
                        <div className="vc-action-card">

                            <div className="vc-action-heading">
                                <span className="vc-action-heading-icon">
                                    ⚡
                                </span>

                                <div>
                                    <h3>Club Actions</h3>
                                    <p>Manage your participation</p>
                                </div>
                            </div>

                            {/* Join */}
                            {!isMember && currentRole === "student" && (
                                <button
                                    className="vc-join-btn"
                                    onClick={handleJoinClub}
                                    disabled={actionLoading}
                                >
                                    <span>＋</span>
                                    {actionLoading
                                        ? "Please wait..."
                                        : "Join This Club"}
                                </button>
                            )}

                            {/* Leave */}
                            {isMember && !isOwner &&
                                currentRole === "student" && (
                                    <button
                                        className="vc-leave-btn"
                                        onClick={handleLeaveClub}
                                        disabled={actionLoading}
                                    >
                                        <span>↗</span>
                                        {actionLoading
                                            ? "Please wait..."
                                            : "Leave Club"}
                                    </button>
                                )}

                            {/* Joined status */}
                            {isMember && currentRole === "student" && (
                                <div className="vc-joined-status">
                                    <span>✓</span>
                                    You are a member of this club
                                </div>
                            )}

                            {/* Report */}
                            {currentRole === "student" &&
                                isMember &&
                                !isOwner &&
                                !hasReported && (
                                    <button
                                        className="vc-report-btn"
                                        onClick={() => {
                                            setShowReportForm(true);
                                            setMessage("");
                                        }}
                                    >
                                        <span>⚑</span>
                                        Report This Club
                                    </button>
                                )}

                            {/* Already Reported */}
                            {currentRole === "student" && hasReported && (
                                <div className="vc-already-reported">
                                    ✓ You have already reported this club
                                </div>
                            )}

                            {/* Owner/Admin */}
                            {(isOwner || currentRole === "admin") && (
                                <div className="vc-admin-label">
                                    <span>⚙</span>
                                    Management Options
                                </div>
                            )}

                            {/* Delete */}
                            {(isOwner || currentRole === "admin") && (
                                <button
                                    className="vc-delete-btn"
                                    onClick={handleDeleteClub}
                                    disabled={actionLoading}
                                >
                                    <span>⌫</span>
                                    {actionLoading
                                        ? "Deleting..."
                                        : "Delete Club"}
                                </button>
                            )}

                            {/* Report Form */}
                            {showReportForm && !hasReported && (
                                <div className="vc-report-form">

                                    <div className="vc-report-heading">
                                        <div>
                                            <h4>Report This Club</h4>
                                            <p>
                                                Tell the administrator why
                                                this club needs attention.
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setShowReportForm(false);
                                                setReportReason("");
                                            }}
                                            disabled={reportLoading}
                                        >
                                            ×
                                        </button>
                                    </div>

                                    <textarea
                                        value={reportReason}
                                        onChange={(e) =>
                                            setReportReason(e.target.value)
                                        }
                                        placeholder="Describe the issue..."
                                        rows="5"
                                        maxLength={500}
                                    />

                                    <div className="vc-report-character-count">
                                        {reportReason.length}/500
                                    </div>

                                    <button
                                        className="vc-report-submit"
                                        onClick={handleReportClub}
                                        disabled={
                                            reportLoading ||
                                            !reportReason.trim()
                                        }
                                    >
                                        {reportLoading
                                            ? "Submitting..."
                                            : "Submit Report"}
                                    </button>

                                </div>
                            )}

                        </div>

                        {/* INFORMATION CARD */}
                        <div className="vc-owner-card">

                            <div className="vc-info-heading">
                                <span>ⓘ</span>
                                <h3>Club Information</h3>
                            </div>

                            <div className="vc-info-item">
                                <span>Club Name</span>
                                <strong>{club.clubName}</strong>
                            </div>

                            <div className="vc-info-item">
                                <span>Category</span>
                                <strong>{club.category || "General"}</strong>
                            </div>

                            <div className="vc-info-item">
                                <span>Total Members</span>
                                <strong>{members.length} Members</strong>
                            </div>

                            <div className="vc-info-item">
                                <span>Created By</span>
                                <strong>
                                    {club.createdBy?.name || "Unknown"}
                                </strong>
                            </div>

                            <div className="vc-info-item">
                                <span>Created Date</span>
                                <strong>
                                    {club.createdAt
                                        ? new Date(
                                            club.createdAt
                                        ).toLocaleDateString()
                                        : "Not available"}
                                </strong>
                            </div>

                        </div>

                        {/* Small Help Card */}
                        <div className="vc-help-card">
                            <span>✦</span>
                            <h4>Stay Connected</h4>
                            <p>
                                Join campus communities, share ideas
                                and participate in exciting activities.
                            </p>
                        </div>

                    </aside>

                </div>

            </main>

            {/* Footer */}
            <footer className="vc-footer">
                <div className="vc-footer-brand">
                    <span>C</span>
                    Campus Connect
                </div>

                <p>
                    Connecting students, building communities.
                </p>

                <small>
                    © {new Date().getFullYear()} Campus Connect. All rights reserved.
                </small>
            </footer>

        </div>
    );
}

export default ViewClub;
