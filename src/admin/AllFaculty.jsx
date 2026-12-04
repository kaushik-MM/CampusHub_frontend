
import axios from "axios";
import { useEffect, useState } from "react";
import "./AllFaculty.css";

function AllFaculty() {
    const [faculty, setFaculty] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchFaculty = () => {
        axios
            .get("https://campushub-backend-5dea.onrender.com/api/allFaculty")
            .then((res) => {
                setFaculty(res.data);
            })
            .catch((err) => {
                console.error("Error fetching faculty:", err);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchFaculty();
    }, []);

    const changeStatus = (id) => {
        axios
            .get(`https://campushub-backend-5dea.onrender.com/api/changeStatus/${id}`)
            .then((res) => {
                alert(res.data.message || res.data.massege || "Status updated");
                fetchFaculty();
            })
            .catch((err) => {
                console.error("Error changing status:", err);
                alert("Unable to change faculty status.");
            });
    };

    const filteredFaculty = faculty.filter((user) =>
        [user.name, user.email, user.phone, user.role, user.status]
            .some((value) =>
                String(value || "").toLowerCase().includes(search.toLowerCase())
            )
    );

    const activeCount = faculty.filter(
        (user) => String(user.status).toLowerCase() === "active"
    ).length;

    const inactiveCount = faculty.length - activeCount;

    return (
        <div className="faculty-page">
            <div className="faculty-heading">
                <div>
                    <span className="faculty-eyebrow">CAMPUS CONNECT / ADMIN</span>
                    <h1>Faculty Management</h1>
                    <p>Manage faculty profiles, joining details, and account status.</p>
                </div>

                <div className="faculty-total-badge">
                    <span className="faculty-total-icon">♙</span>
                    <div>
                        <strong>{faculty.length}</strong>
                        <span>Total Faculty</span>
                    </div>
                </div>
            </div>

            <div className="faculty-stats">
                <div className="faculty-stat-card">
                    <div className="stat-icon total-icon">♙</div>
                    <div>
                        <p>Total Faculty</p>
                        <h2>{faculty.length}</h2>
                    </div>
                </div>

                <div className="faculty-stat-card">
                    <div className="stat-icon active-icon">✓</div>
                    <div>
                        <p>Active Faculty</p>
                        <h2>{activeCount}</h2>
                    </div>
                </div>

                <div className="faculty-stat-card">
                    <div className="stat-icon inactive-icon">◷</div>
                    <div>
                        <p>Other Status</p>
                        <h2>{inactiveCount}</h2>
                    </div>
                </div>
            </div>

            <div className="faculty-table-card">
                <div className="faculty-table-heading">
                    <div>
                        <h2>All Faculty Members</h2>
                        <p>View and manage registered faculty accounts.</p>
                    </div>

                    <div className="faculty-search">
                        <span>⌕</span>
                        <input
                            type="text"
                            placeholder="Search faculty..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="faculty-table-wrapper">
                    <table className="faculty-table">
                        <thead>
                            <tr>
                                <th>SL NO.</th>
                                <th>FACULTY</th>
                                <th>PHONE</th>
                                <th>YEAR OF JOINING</th>
                                <th>ROLE</th>
                                <th>STATUS</th>
                                <th>ACTION</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="7" className="faculty-empty">
                                        Loading faculty members...
                                    </td>
                                </tr>
                            ) : filteredFaculty.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="faculty-empty">
                                        No faculty members found.
                                    </td>
                                </tr>
                            ) : (
                                filteredFaculty.map((user, index) => {
                                    const isActive =
                                        String(user.status).toLowerCase() === "active";

                                    return (
                                        <tr key={user._id}>
                                            <td>{index + 1}</td>

                                            <td>
                                                <div className="faculty-person">
                                                    <div className="faculty-avatar">
                                                        {user.name?.charAt(0).toUpperCase() || "F"}
                                                    </div>
                                                    <div className="faculty-person-info">
                                                        <strong>{user.name}</strong>
                                                        <span>{user.email}</span>
                                                    </div>
                                                </div>
                                            </td>

                                            <td>{user.phone || "—"}</td>
                                            <td>{user.yearOfJoining || "—"}</td>

                                            <td>
                                                <span className="faculty-role">
                                                    {user.role || "Faculty"}
                                                </span>
                                            </td>

                                            <td>
                                                <span
                                                    className={`faculty-status ${
                                                        isActive ? "status-active" : "status-inactive"
                                                    }`}
                                                >
                                                    <span className="status-dot"></span>
                                                    {user.status || "Unknown"}
                                                </span>
                                            </td>

                                            <td>
                                                <button
                                                    className={`faculty-action ${
                                                        isActive ? "deactivate-btn" : "activate-btn"
                                                    }`}
                                                    onClick={() => changeStatus(user._id)}
                                                >
                                                    {isActive ? "Deactivate" : "Activate"}
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="faculty-table-footer">
                    Showing <strong>{filteredFaculty.length}</strong> of{" "}
                    <strong>{faculty.length}</strong> faculty members
                </div>
            </div>
        </div>
    );
}

export default AllFaculty;
