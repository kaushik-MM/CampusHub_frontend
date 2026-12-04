
import { useState } from "react";
import axios from "axios";
import "./EventCreate.css";

const initialFormData = {
    title: "",
    description: "",
    category: "",
    eventType: "",
    eventDate: "",
    startTime: "",
    endTime: "",
    venue: "",
    organizer: "",
    registrationDeadline: "",
    maxParticipants: "",
};

function EventCreate() {
    const [myFormData, setFormData] = useState(initialFormData);
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]: value,
        }));
    };

    const handleImageChange = (event) => {
        const file = event.target.files[0];

        setImage(file || null);
        setPreview(file ? URL.createObjectURL(file) : "");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!localStorage.getItem("userid")) {
            alert("Please log in before creating an event.");
            return;
        }

        if (myFormData.endTime <= myFormData.startTime) {
            alert("End time must be later than start time.");
            return;
        }

        if (
            myFormData.registrationDeadline > myFormData.eventDate
        ) {
            alert("Registration deadline cannot be after the event date.");
            return;
        }

        if (Number(myFormData.maxParticipants) < 1) {
            alert("Maximum participants must be at least 1.");
            return;
        }

        const data = new FormData();

        Object.entries(myFormData).forEach(([key, value]) => {
            data.append(key, value);
        });

        data.append("createdBy", localStorage.getItem("userid"));

        if (image) {
            data.append("image", image);
        }

        try {
            setLoading(true);

            const response = await axios.post(
                "https://campushub-backend-5dea.onrender.com/api/createEvent",
                data
            );

            alert(response.data.message || "Event created successfully!");

            setFormData(initialFormData);
            setImage(null);
            setPreview("");

            event.target.reset();
        } catch (error) {
            console.error("Create event error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to create event. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="event-create-page">

            {/* Hero Banner */}
            <div className="event-hero">
                <div className="event-hero-content">
                    <span className="event-hero-label">
                        CAMPUS CONNECT / EVENT MANAGEMENT
                    </span>

                    <h1>Create New Event</h1>

                    <p>
                        Organize, connect, and create memorable campus experiences.
                    </p>
                </div>

                <div className="event-hero-icon">📅</div>
            </div>

            <div className="event-create-layout">

                {/* Event Form */}
                <div className="event-form-card">
                    <div className="event-form-heading">
                        <div className="event-heading-icon">＋</div>

                        <div>
                            <h2>Event Details</h2>
                            <p>Fill in the details below to create an event.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="event-form-grid">

                            <div className="event-field">
                                <label htmlFor="title">Event Title *</label>
                                <input
                                    id="title"
                                    type="text"
                                    name="title"
                                    value={myFormData.title}
                                    onChange={handleChange}
                                    placeholder="Enter event title"
                                    required
                                />
                            </div>

                            <div className="event-field">
                                <label htmlFor="category">Category *</label>
                                <select
                                    id="category"
                                    name="category"
                                    value={myFormData.category}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Choose category</option>
                                    <option value="Technical">Technical</option>
                                    <option value="Cultural">Cultural</option>
                                    <option value="Sports">Sports</option>
                                    <option value="Workshop">Workshop</option>
                                    <option value="Seminar">Seminar</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="event-field event-description-field">
                                <label htmlFor="description">Description *</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={myFormData.description}
                                    onChange={handleChange}
                                    placeholder="Describe your event..."
                                    rows="4"
                                    required
                                />
                            </div>

                            <div className="event-field">
                                <label htmlFor="eventType">Event Type *</label>
                                <select
                                    id="eventType"
                                    name="eventType"
                                    value={myFormData.eventType}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Choose event type</option>
                                    <option value="College">College</option>
                                    <option value="Department">Department</option>
                                    <option value="Club">Club</option>
                                </select>
                            </div>

                            <div className="event-field">
                                <label htmlFor="eventDate">Event Date *</label>
                                <input
                                    id="eventDate"
                                    type="date"
                                    name="eventDate"
                                    value={myFormData.eventDate}
                                    onChange={handleChange}
                                    min={new Date().toLocaleDateString("en-CA")}
                                    required
                                />
                            </div>

                            <div className="event-field">
                                <label htmlFor="startTime">Start Time *</label>
                                <input
                                    id="startTime"
                                    type="time"
                                    name="startTime"
                                    value={myFormData.startTime}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="event-field">
                                <label htmlFor="endTime">End Time *</label>
                                <input
                                    id="endTime"
                                    type="time"
                                    name="endTime"
                                    value={myFormData.endTime}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="event-field">
                                <label htmlFor="venue">Venue *</label>
                                <input
                                    id="venue"
                                    type="text"
                                    name="venue"
                                    value={myFormData.venue}
                                    onChange={handleChange}
                                    placeholder="Enter event venue"
                                    required
                                />
                            </div>

                            <div className="event-field">
                                <label htmlFor="organizer">Organizer *</label>
                                <input
                                    id="organizer"
                                    type="text"
                                    name="organizer"
                                    value={myFormData.organizer}
                                    onChange={handleChange}
                                    placeholder="Enter organizer name"
                                    required
                                />
                            </div>

                            <div className="event-field">
                                <label htmlFor="registrationDeadline">
                                    Registration Deadline *
                                </label>
                                <input
                                    id="registrationDeadline"
                                    type="date"
                                    name="registrationDeadline"
                                    value={myFormData.registrationDeadline}
                                    onChange={handleChange}
                                    min={new Date().toLocaleDateString("en-CA")}
                                    max={myFormData.eventDate || undefined}
                                    required
                                />
                            </div>

                            <div className="event-field">
                                <label htmlFor="maxParticipants">
                                    Maximum Participants *
                                </label>
                                <input
                                    id="maxParticipants"
                                    type="number"
                                    name="maxParticipants"
                                    value={myFormData.maxParticipants}
                                    onChange={handleChange}
                                    placeholder="Enter maximum participants"
                                    min="1"
                                    required
                                />
                            </div>

                            {/* Image Upload */}
                            <div className="event-field event-image-field">
                                <label htmlFor="image">Event Image</label>

                                <label className="event-upload-box" htmlFor="image">
                                    <span className="event-upload-icon">⇧</span>

                                    <span>
                                        <strong>
                                            {image ? image.name : "Choose an image"}
                                        </strong>
                                        <small>JPG, PNG, or WEBP</small>
                                    </span>
                                </label>

                                <input
                                    className="event-file-input"
                                    id="image"
                                    type="file"
                                    name="image"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={handleImageChange}
                                />

                                {preview && (
                                    <div className="event-image-preview">
                                        <img src={preview} alt="Event preview" />
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setImage(null);
                                                setPreview("");
                                                document.getElementById("image").value = "";
                                            }}
                                        >
                                            Remove image
                                        </button>
                                    </div>
                                )}
                            </div>

                        </div>

                        <div className="event-form-actions">
                            <button
                                type="submit"
                                className="event-submit-btn"
                                disabled={loading}
                            >
                                {loading ? "Creating Event..." : "➤  Create Event"}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Right Sidebar */}
                <aside className="event-info-sidebar">

                    <div className="event-tips-card">
                        <h3>💡 Quick Tips</h3>
                        <p>
                            Make your event engaging with a clear title, a useful
                            description, and an attractive image.
                        </p>

                        <div className="event-tip">
                            <span>🎯</span>
                            <div>
                                <strong>Choose the right category</strong>
                                <p>Help students discover your event easily.</p>
                            </div>
                        </div>

                        <div className="event-tip">
                            <span>🕒</span>
                            <div>
                                <strong>Set a proper date and time</strong>
                                <p>Avoid scheduling conflicts.</p>
                            </div>
                        </div>

                        <div className="event-tip">
                            <span>👥</span>
                            <div>
                                <strong>Set participant limits</strong>
                                <p>Manage registrations effectively.</p>
                            </div>
                        </div>
                    </div>

                    <div className="event-preview-card">
                        <span className="event-preview-icon">◉</span>
                        <h3>Event Preview</h3>

                        {preview && (
                            <img
                                className="event-preview-image"
                                src={preview}
                                alt="Selected event"
                            />
                        )}

                        <h4>
                            {myFormData.title || "Your event title"}
                        </h4>

                        <p>
                            {myFormData.description ||
                                "Your event description will appear here."}
                        </p>

                        <div className="event-preview-detail">
                            📂 {myFormData.category || "Event category"}
                        </div>

                        <div className="event-preview-detail">
                            📅 {myFormData.eventDate || "Event date"}
                        </div>

                        <div className="event-preview-detail">
                            📍 {myFormData.venue || "Event venue"}
                        </div>
                    </div>

                </aside>
            </div>
        </div>
    );
}

export default EventCreate;
