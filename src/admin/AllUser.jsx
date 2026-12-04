
import axios from "axios";
import { useEffect, useState } from "react";
import "./AllUser.css";

function AllUser() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchUsers = () => {
        axios
            .get("https://campushub-backend-5dea.onrender.com/api/allUser")
            .then((res) => {
                setUsers(res.data);
            })
            .catch((err) => {
                console.error("Error fetching students:", err);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const changeStatus = (id) => {
        axios
            .get(`https://campushub-backend-5dea.onrender.com/api/changeStatus/${id}`)
            .then((res) => {
                alert(res.data.message || res.data.massege || "Status updated");
                fetchUsers();
            })
            .catch((err) => {
                console.error("Error changing student status:", err);
                alert("Unable to change student status.");
            });
    };

    const filteredUsers = users.filter((user) =>
        [user.name, user.email, user.phone, user.role, user.status]
            .some((value) =>
                String(value || "").toLowerCase().includes(search.toLowerCase())
            )
    );

    const activeCount = users.filter(
        (user) => String(user.status).toLowerCase() === "active"
    ).length;

    const inactiveCount = users.length - activeCount;

    return (
        <div className="student-page">
            <div className="student-heading">
                <div>
                    <span className="student-eyebrow">CAMPUS CONNECT / ADMIN</span>
                    <h1>Student Management</h1>
                    <p>Manage student profiles, joining details, and account status.</p>
                </div>

                <div className="student-total-badge">
                    <span className="student-total-icon">♙</span>
                    <div>
                        <strong>{users.length}</strong>
                        <span>Total Students</span>
                    </div>
                </div>
            </div>

            <div className="student-stats">
                <div className="student-stat-card">
                    <div className="student-stat-icon total-students-icon">♙</div>
                    <div>
                        <p>Total Students</p>
                        <h2>{users.length}</h2>
                    </div>
                </div>

                <div className="student-stat-card">
                    <div className="student-stat-icon active-students-icon">✓</div>
                    <div>
                        <p>Active Students</p>
                        <h2>{activeCount}</h2>
                    </div>
                </div>

                <div className="student-stat-card">
                    <div className="student-stat-icon inactive-students-icon">◷</div>
                    <div>
                        <p>Other Status</p>
                        <h2>{inactiveCount}</h2>
                    </div>
                </div>
            </div>

            <div className="student-table-card">
                <div className="student-table-heading">
                    <div>
                        <h2>All Students</h2>
                        <p>View and manage registered student accounts.</p>
                    </div>

                    <div className="student-search">
                        <span>⌕</span>
                        <input
                            type="text"
                            placeholder="Search students..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="student-table-wrapper">
                    <table className="student-table">
                        <thead>
                            <tr>
                                <th>SL NO.</th>
                                <th>STUDENT</th>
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
                                    <td colSpan="7" className="student-empty">
                                        Loading students...
                                    </td>
                                </tr>
                            ) : filteredUsers.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="student-empty">
                                        No students found.
                                    </td>
                                </tr>
                            ) : (
                                filteredUsers.map((user, index) => {
                                    const isActive =
                                        String(user.status).toLowerCase() === "active";

                                    return (
                                        <tr key={user._id}>
                                            <td>{index + 1}</td>

                                            <td>
                                                <div className="student-person">
                                                    <div className="student-avatar">
                                                        {user.name?.charAt(0).toUpperCase() || "S"}
                                                    </div>

                                                    <div className="student-person-info">
                                                        <strong>{user.name}</strong>
                                                        <span>{user.email}</span>
                                                    </div>
                                                </div>
                                            </td>

                                            <td>{user.phone || "—"}</td>
                                            <td>{user.yearOfJoining || "—"}</td>

                                            <td>
                                                <span className="student-role">
                                                    {user.role || "Student"}
                                                </span>
                                            </td>

                                            <td>
                                                <span
                                                    className={`student-status ${
                                                        isActive
                                                            ? "student-status-active"
                                                            : "student-status-inactive"
                                                    }`}
                                                >
                                                    <span className="student-status-dot"></span>
                                                    {user.status || "Unknown"}
                                                </span>
                                            </td>

                                            <td>
                                                <button
                                                    className={`student-action ${
                                                        isActive
                                                            ? "student-deactivate-btn"
                                                            : "student-activate-btn"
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

                <div className="student-table-footer">
                    Showing <strong>{filteredUsers.length}</strong> of{" "}
                    <strong>{users.length}</strong> students
                </div>
            </div>
        </div>
    );
}

export default AllUser;
