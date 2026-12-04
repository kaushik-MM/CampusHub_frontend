
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import "./CreateClub.css";

function CreateClub() {

    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        clubName: "",
        description: "",
        category: "",
        rules: "",
        image: null
    });

    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);

    // Handle input changes
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle image selection
    const handleImage = (event) => {
        const file = event.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Image size should not exceed 5 MB.");
            event.target.value = "";
            return;
        }

        setFormData((prev) => ({
            ...prev,
            image: file
        }));

        setImagePreview(URL.createObjectURL(file));
    };

    // Clean up image preview URL
    useEffect(() => {
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    // Remove image
    const removeImage = () => {
        setFormData((prev) => ({
            ...prev,
            image: null
        }));

        setImagePreview(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    // Reset form
    const resetForm = () => {
        setFormData({
            clubName: "",
            description: "",
            category: "",
            rules: "",
            image: null
        });

        setImagePreview(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    // Submit form
   const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.image) {
        alert("Please upload a club image.");
        return;
    }

    const userId = localStorage.getItem("userid");

    if (!userId) {
        alert("User ID not found.");
        return;
    }

    try {
        setLoading(true);

        const data = new FormData();

        data.append("clubName", formData.clubName);
        data.append("description", formData.description);
        data.append("category", formData.category);
        data.append("rules", formData.rules);
        data.append("image", formData.image);
        data.append("createdBy", userId);
        data.append("studentId", userId);

        const res = await axios.post(
            "https://campushub-backend-5dea.onrender.com/club/createClub",
            data
        );

        alert(res.data.message || "Club created successfully!");
        resetForm();

    } catch (error) {
        console.error("Create Club Error:", error);

        alert(
            error.response?.data?.message ||
            "Unable to create club. Please try again."
        );
    } finally {
        setLoading(false);
    }
};
    return (
        <div className="cc-create-page">

            {/* Page Header */}
            <div className="cc-page-header">

                <div className="cc-breadcrumb">
                    <span>Campus Connect</span>
                    <span>/</span>
                    <span>Clubs</span>
                    <span>/</span>
                    <strong>Create Club</strong>
                </div>

                <div className="cc-header-content">

                    <div>
                        <div className="cc-header-label">
                            CLUB MANAGEMENT
                        </div>

                        <h1>Create a New Club</h1>

                        <p>
                            Build a community, connect students and
                            bring campus experiences to life.
                        </p>
                    </div>

                    <div className="cc-header-decoration">
                        <div className="cc-decoration-circle">
                            CC
                        </div>
                    </div>

                </div>

            </div>

            {/* Main Content */}
            <form
                className="cc-create-layout"
                onSubmit={handleSubmit}
            >

                {/* Left Form Section */}
                <div className="cc-main-form">

                    <div className="cc-section-heading">
                        <div>
                            <span className="cc-step">01</span>
                            <h2>Basic Information</h2>
                            <p>
                                Provide the essential details about your club.
                            </p>
                        </div>

                        <span className="cc-required-note">
                            * Required fields
                        </span>
                    </div>

                    {/* Club Name */}
                    <div className="cc-field">
                        <label htmlFor="clubName">
                            Club Name <span>*</span>
                        </label>

                        <input
                            type="text"
                            id="clubName"
                            name="clubName"
                            value={formData.clubName}
                            onChange={handleChange}
                            placeholder="e.g. Coding & Innovation Club"
                            required
                        />

                        <small>
                            Choose a unique and memorable name.
                        </small>
                    </div>

                    {/* Category */}
                    <div className="cc-field">
                        <label htmlFor="category">
                            Club Category <span>*</span>
                        </label>

                        <select
                            id="category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Choose a category</option>
                            <option value="Technical">Technical</option>
                            <option value="Cultural">Cultural</option>
                            <option value="Sports">Sports</option>
                            <option value="Literary">Literary</option>
                            <option value="Arts">Arts</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    {/* Description */}
                    <div className="cc-field">
                        <label htmlFor="description">
                            Club Description <span>*</span>
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Tell students what your club is about, its objectives and the activities it organizes..."
                            rows="5"
                            required
                        />

                        <small>
                            Explain what makes your club special.
                        </small>
                    </div>

                    <div className="cc-divider"></div>

                    {/* Rules */}
                    <div className="cc-section-heading cc-rules-heading">
                        <div>
                            <span className="cc-step">02</span>
                            <h2>Club Guidelines</h2>
                            <p>
                                Set expectations for club members.
                            </p>
                        </div>
                    </div>

                    <div className="cc-field">
                        <label htmlFor="rules">
                            Rules & Regulations
                        </label>

                        <textarea
                            id="rules"
                            name="rules"
                            value={formData.rules}
                            onChange={handleChange}
                            placeholder="1. Respect all club members&#10;2. Participate in club activities&#10;3. Follow college guidelines..."
                            rows="5"
                        />

                        <small>
                            These guidelines help maintain a positive
                            club environment.
                        </small>
                    </div>

                    {/* Form Actions */}
                    <div className="cc-form-actions">

                        <button
                            type="button"
                            className="cc-reset-btn"
                            onClick={resetForm}
                            disabled={loading}
                        >
                            Reset Form
                        </button>

                        <button
                            type="submit"
                            className="cc-submit-btn"
                            disabled={loading}
                        >
                            {loading ? "Creating..." : "Create Club"}
                            {!loading && <span> →</span>}
                        </button>

                    </div>

                </div>

                {/* Right Side Panel */}
                <aside className="cc-side-panel">

                    {/* Image Upload Card */}
                    <div className="cc-image-card">

                        <div className="cc-side-title">
                            <div>
                                <span className="cc-step">03</span>
                                <h2>Club Identity</h2>
                            </div>
                            <span className="cc-optional">Required</span>
                        </div>

                        <p className="cc-side-description">
                            Upload an attractive image that represents
                            your club and helps students recognize it.
                        </p>

                        {/* Preview */}
                        <div className={`cc-preview-box ${imagePreview ? "has-image" : ""}`}>

                            {imagePreview ? (
                                <>
                                    <img
                                        src={imagePreview}
                                        alt="Club preview"
                                    />

                                    <button
                                        type="button"
                                        className="cc-remove-image"
                                        onClick={removeImage}
                                        aria-label="Remove selected image"
                                    >
                                        ×
                                    </button>

                                    <div className="cc-preview-overlay">
                                        <span>IMAGE PREVIEW</span>
                                    </div>
                                </>
                            ) : (
                                <div className="cc-empty-preview">
                                    <div className="cc-preview-icon">
                                        +
                                    </div>

                                    <h3>Your club image</h3>

                                    <p>
                                        Your selected image will appear here.
                                    </p>
                                </div>
                            )}

                        </div>

                        {/* Upload Input */}
                        <div className="cc-upload-area">

                            <input
                                type="file"
                                id="clubImage"
                                ref={fileInputRef}
                                accept="image/png,image/jpeg,image/webp"
                                onChange={handleImage}
                                required
                            />

                            <label
                                htmlFor="clubImage"
                                className="cc-upload-btn"
                            >
                                {imagePreview ? "Change Image" : "Choose Image"}
                            </label>

                            <p>
                                PNG, JPG or WEBP · Maximum 5 MB
                            </p>

                            {formData.image && (
                                <div className="cc-file-info">
                                    <span>✓</span>
                                    <span>{formData.image.name}</span>
                                </div>
                            )}

                        </div>

                    </div>

                    {/* Tips Card */}
                    <div className="cc-tips-card">

                        <div className="cc-tips-icon">
                            i
                        </div>

                        <div>
                            <h3>Design Tip</h3>

                            <p>
                                Use a high-quality square or landscape
                                image. A clear club logo or activity
                                photograph works best.
                            </p>
                        </div>

                    </div>

                    {/* Information Card */}
                    <div className="cc-info-card">
                        <span className="cc-info-label">
                            CAMPUS CONNECT
                        </span>

                        <h3>Connect. Collaborate. Create.</h3>

                        <p>
                            Every great campus community starts with
                            an idea. Bring yours to life!
                        </p>
                    </div>

                </aside>

            </form>

        </div>
    );
}

export default CreateClub;
