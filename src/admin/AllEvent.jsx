
import axios from "axios";
import { useEffect, useState } from "react";
import "./AllEvent.css";

function AllEvent() {
    const [events, setEvents] = useState([]);
    const [registrations, setRegistrations] = useState([]);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [loading, setLoading] = useState(true);

    const role = localStorage.getItem("role");
    const userid = localStorage.getItem("userid");

    useEffect(() => {
        axios
            .get("https://campushub-backend-5dea.onrender.com/api/allEvent")
            .then((res) => setEvents(res.data))
            .catch((err) => console.error("Error fetching events:", err))
            .finally(() => setLoading(false));
    }, []);

    const sortedEvents = [...events].sort((a, b) => {
        const order = { upcoming: 1, ongoing: 2, completed: 3 };

        return (
            (order[a.status?.toLowerCase()] || 4) -
            (order[b.status?.toLowerCase()] || 4)
        );
    });

    const categories = [
        "All",
        ...new Set(events.map((event) => event.category).filter(Boolean)),
    ];

    const filteredEvents = sortedEvents.filter((event) => {
        const searchText = [
            event.title,
            event.description,
            event.venue,
            event.organizer,
            event.category,
        ]
            .join(" ")
            .toLowerCase();

        return (
            searchText.includes(search.toLowerCase()) &&
            (category === "All" || event.category === category)
        );
    });

    const deleteEvent = async (id) => {
        if (!window.confirm("Are you sure you want to delete this event?")) {
            return;
        }

        try {
            const res = await axios.delete(
                `https://campushub-backend-5dea.onrender.com/api/deleteEvent/${id}`
            );

            alert(res.data.message || "Event deleted successfully");

            setEvents((prev) => prev.filter((event) => event._id !== id));

            if (selectedEvent === id) {
                setSelectedEvent(null);
                setRegistrations([]);
            }
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Unable to delete event");
        }
    };

    const registerEvent = async (eventid) => {
        if (!userid) {
            alert("Please log in to register.");
            return;
        }

        try {
            const res = await axios.post(
                "https://campushub-backend-5dea.onrender.com/api/registerEvent",
                { eventid, userid }
            );

            alert(res.data.message || "Registration successful");
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Registration failed");
        }
    };

    const viewRegistration = async (eventid) => {
        if (selectedEvent === eventid) {
            setSelectedEvent(null);
            setRegistrations([]);
            return;
        }

        try {
            const res = await axios.get(
                `https://campushub-backend-5dea.onrender.com/api/eventRegistrations/${eventid}`
            );

            setRegistrations(res.data);
            setSelectedEvent(eventid);
        } catch (err) {
            console.error(err);
            alert("Unable to fetch registrations. Check your API route.");
        }
    };

    const formatDate = (date) => {
        if (!date) return "Not specified";

        const dateString = String(date).slice(0, 10);
        const parsedDate = new Date(`${dateString}T00:00:00`);

        return Number.isNaN(parsedDate.getTime())
            ? dateString
            : parsedDate.toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
              });
    };

    const getStatus = (status) =>
        String(status || "upcoming").toLowerCase();

    return (
        <div className="all-event-page">
            {/* Hero */}
            <section className="all-event-hero">
                <div className="all-event-hero-content">
                    <span className="all-event-eyebrow">
                        CAMPUS CONNECT / EVENTS
                    </span>

                    <h1>Discover Campus Events</h1>

                    <p>
                        Explore opportunities, connect with your campus
                        community, and make every moment count.
                    </p>

                    <div className="event-hero-stats">
                        <div>
                            <strong>{events.length}</strong>
                            <span>Total Events</span>
                        </div>
                        <div>
                            <strong>
                                {events.filter(
                                    (e) => getStatus(e.status) === "upcoming"
                                ).length}
                            </strong>
                            <span>Upcoming</span>
                        </div>
                        <div>
                            <strong>
                                {events.filter(
                                    (e) => getStatus(e.status) === "ongoing"
                                ).length}
                            </strong>
                            <span>Ongoing</span>
                        </div>
                    </div>
                </div>

                <div className="all-event-hero-art">📅</div>
            </section>

            {/* Search and filters */}
            <section className="event-toolbar">
                <div className="event-toolbar-heading">
                    <div>
                        <h2>All Events</h2>
                        <p>Find the right event for you.</p>
                    </div>

                    <span className="event-count-badge">
                        {filteredEvents.length} Events
                    </span>
                </div>

                <div className="event-filters">
                    <div className="event-search-box">
                        <span>⌕</span>
                        <input
                            type="text"
                            placeholder="Search events, venues, organizers..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        className="event-category-filter"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        {categories.map((item) => (
                            <option key={item} value={item}>
                                {item === "All" ? "All Categories" : item}
                            </option>
                        ))}
                    </select>
                </div>
            </section>

            {/* Event cards */}
            {loading ? (
                <div className="event-message">Loading events...</div>
            ) : filteredEvents.length === 0 ? (
                <div className="event-message">
                    <span>📭</span>
                    <h3>No events found</h3>
                    <p>Try another search term or category.</p>
                </div>
            ) : (
                <section className="all-event-grid">
                    {filteredEvents.map((event) => {
                        const status = getStatus(event.status);

                        return (
                            <article className="modern-event-card" key={event._id}>
                                <div className="modern-event-image-wrap">
                                    {event.image ? (
                                        <img
                                            className="modern-event-image"
                                            src={`https://campushub-backend-5dea.onrender.com/events/${event.image}`}
                                            alt={event.title}
                                            onError={(e) => {
                                                e.currentTarget.style.display = "none";
                                                e.currentTarget.nextElementSibling.style.display =
                                                    "flex";
                                            }}
                                        />
                                    ) : null}

                                    <div
                                        className="event-image-placeholder"
                                        style={{
                                            display: event.image ? "none" : "flex",
                                        }}
                                    >
                                        <span>📅</span>
                                        <p>Campus Event</p>
                                    </div>

                                    <span
                                        className={`modern-event-status status-${status}`}
                                    >
                                        <span className="event-status-dot"></span>
                                        {event.status || "Upcoming"}
                                    </span>

                                    <span className="modern-event-category">
                                        {event.category || "General"}
                                    </span>
                                </div>

                                <div className="modern-event-content">
                                    <div className="modern-event-type">
                                        {event.eventType || "Campus Event"}
                                    </div>

                                    <h3>{event.title}</h3>

                                    <p className="modern-event-description">
                                        {event.description ||
                                            "Discover more about this campus event."}
                                    </p>

                                    <div className="modern-event-details">
                                        <div>
                                            <span>📅</span>
                                            <p>
                                                <small>Event Date</small>
                                                <strong>
                                                    {formatDate(event.eventDate)}
                                                </strong>
                                            </p>
                                        </div>

                                        <div>
                                            <span>🕒</span>
                                            <p>
                                                <small>Event Time</small>
                                                <strong>
                                                    {event.startTime || "--:--"} -{" "}
                                                    {event.endTime || "--:--"}
                                                </strong>
                                            </p>
                                        </div>

                                        <div>
                                            <span>📍</span>
                                            <p>
                                                <small>Venue</small>
                                                <strong>{event.venue || "Not specified"}</strong>
                                            </p>
                                        </div>

                                        <div>
                                            <span>👤</span>
                                            <p>
                                                <small>Organizer</small>
                                                <strong>
                                                    {event.organizer || "Not specified"}
                                                </strong>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="modern-event-deadline">
                                        <span>Registration Deadline</span>
                                        <strong>
                                            {formatDate(event.registrationDeadline)}
                                        </strong>
                                    </div>

                                    <div className="modern-event-capacity">
                                        <span>Maximum Participants</span>
                                        <strong>{event.maxParticipants ?? "—"}</strong>
                                    </div>

                                    <div className="modern-event-creator">
                                        <div className="creator-avatar">
                                            {event.createdBy?.name
                                                ?.charAt(0)
                                                .toUpperCase() || "C"}
                                        </div>

                                        <div>
                                            <small>Created by</small>
                                            <strong>
                                                {event.createdBy?.name || "N/A"}
                                            </strong>
                                        </div>

                                        <span className="creator-role">
                                            {event.createdBy?.role || "N/A"}
                                        </span>
                                    </div>

                                    <div className="modern-event-actions">
                                        {role === "student" && (
                                            <button
                                                className="modern-event-btn register-event-btn"
                                                onClick={() =>
                                                    registerEvent(event._id)
                                                }
                                                disabled={status === "completed"}
                                            >
                                                {status === "completed"
                                                    ? "Event Completed"
                                                    : "Register Now →"}
                                            </button>
                                        )}

                                        {(role === "admin" || role === "faculty") && (
                                            <>
                                                <button
                                                    className="modern-event-btn view-registrations-btn"
                                                    onClick={() =>
                                                        viewRegistration(event._id)
                                                    }
                                                >
                                                    {selectedEvent === event._id
                                                        ? "Hide Registrations"
                                                        : "View Registrations"}
                                                </button>

                                                {role === "admin" && (
                                                    <button
                                                        className="modern-event-btn delete-event-btn"
                                                        onClick={() =>
                                                            deleteEvent(event._id)
                                                        }
                                                    >
                                                        Delete
                                                    </button>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </section>
            )}

            {/* Registration table */}
            {(role === "admin" || role === "faculty") && selectedEvent && (
                <section className="event-registration-panel">
                    <div className="registration-heading">
                        <div>
                            <span className="all-event-eyebrow">
                                EVENT MANAGEMENT
                            </span>
                            <h2>Registered Students</h2>
                            <p>
                                {events.find((event) => event._id === selectedEvent)
                                    ?.title || "Selected event"}
                            </p>
                        </div>

                        <button
                            className="close-registration-btn"
                            onClick={() => {
                                setSelectedEvent(null);
                                setRegistrations([]);
                            }}
                        >
                            ✕ Close
                        </button>
                    </div>

                    {registrations.length === 0 ? (
                        <div className="event-message">
                            <span>👥</span>
                            <h3>No registrations yet</h3>
                            <p>No students have registered for this event.</p>
                        </div>
                    ) : (
                        <div className="registration-table-wrap">
                            <table className="modern-registration-table">
                                <thead>
                                    <tr>
                                        <th>SL NO.</th>
                                        <th>STUDENT NAME</th>
                                        <th>EMAIL ADDRESS</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {registrations.map((registration, index) => (
                                        <tr key={registration._id}>
                                            <td>{index + 1}</td>
                                            <td>
                                                <div className="registration-student">
                                                    <span className="registration-avatar">
                                                        {registration.userid?.name
                                                            ?.charAt(0)
                                                            .toUpperCase() || "S"}
                                                    </span>
                                                    {registration.userid?.name || "N/A"}
                                                </div>
                                            </td>
                                            <td>
                                                {registration.userid?.email || "N/A"}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            )}
        </div>
    );
}

export default AllEvent;
