
import { useState, useEffect } from "react";
import axios from "axios";

function CreatePost({ onPostCreated }) {

    const [content, setContent] = useState("");
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);

    const user = {
        _id: localStorage.getItem("userid"),
        name: localStorage.getItem("name"),
        role: localStorage.getItem("role")
    };

    useEffect(() => {

        if (!image) {
            setPreview("");
            return;
        }

        const url = URL.createObjectURL(image);
        setPreview(url);

        return () => URL.revokeObjectURL(url);

    }, [image]);

    const handleImageChange = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        const validTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/gif"
        ];

        if (!validTypes.includes(file.type)) {
            alert("Only JPG, PNG, WEBP and GIF images are allowed");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Image must be below 5 MB");
            e.target.value = "";
            return;
        }

        setImage(file);
        e.target.value = "";

    };

    const createPost = async () => {

        if (!content.trim() && !image) {
            alert("Write something or upload an image");
            return;
        }

        if (!user._id || !user.role) {
            alert("Please login again. User information not found.");
            return;
        }

        if (!["student", "faculty"].includes(user.role.toLowerCase())) {
            alert("Admin cannot create posts");
            return;
        }

        const formData = new FormData();

        formData.append("content", content.trim());
        formData.append("userid", user._id);
        formData.append("role", user.role.toLowerCase());

        if (image) {
            formData.append("image", image);
        }

        try {

            setLoading(true);

            const response = await axios.post(
                "http://localhost:400/post/createPost",
                formData
            );

            if (onPostCreated) {
                onPostCreated(response.data.post);
            }

            setContent("");
            setImage(null);

            alert("Post created successfully!");

        } catch (error) {

            console.log(
                "Create Post Error:",
                error.response?.data || error
            );

            alert(
                error.response?.data?.message ||
                "Unable to create post"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="create-post">

            <div className="create-post-heading">

                <div>
                    <span className="create-post-tag">
                        CAMPUS COMMUNITY
                    </span>

                    <h3>Create Post</h3>

                    <p>
                        Share your thoughts, ideas and campus moments.
                    </p>
                </div>

                <div className="create-post-icon">
                    <i className="fa-solid fa-pen-to-square"></i>
                </div>

            </div>

            <div className="create-user-info">

                <div className="create-user-avatar">
                    {user.name?.charAt(0).toUpperCase() || "U"}
                </div>

                <div className="create-user-details">

                    <h4>{user.name || "Campus User"}</h4>

                    <span>
                        <i className="fa-solid fa-globe"></i>
                        {" "}Posting to Campus Community
                    </span>

                </div>

                <span className="create-user-role">
                    {user.role || "User"}
                </span>

            </div>

            <div className="create-text-area">

                <textarea
                    placeholder="What's happening on your campus today? Share something interesting..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    maxLength={2000}
                />

                <div className="create-text-footer">

                    <span>
                        Express yourself and inspire others ✨
                    </span>

                    <span>
                        {content.length}/2000
                    </span>

                </div>

            </div>

            {preview && (

                <div className="image-preview">

                    <div className="preview-header">

                        <span>
                            <i className="fa-regular fa-image"></i>
                            {" "}Image Preview
                        </span>

                        <button
                            type="button"
                            onClick={() => setImage(null)}
                            title="Remove image"
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>

                    </div>

                    <div className="preview-item">
                        <img src={preview} alt="Post preview" />
                    </div>

                </div>

            )}

            <div className="create-post-options">

                <div className="upload-info">

                    <div className="upload-icon">
                        <i className="fa-regular fa-image"></i>
                    </div>

                    <div>
                        <h4>Add to your post</h4>
                        <p>Photos up to 5 MB</p>
                    </div>

                </div>

                <label className="upload-image-btn">

                    <i className="fa-solid fa-camera"></i>

                    {image ? "Change Photo" : "Add Photo"}

                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        hidden
                        onChange={handleImageChange}
                    />

                </label>

            </div>

            <div className="create-post-footer">

                <span className="create-footer-message">
                    <i className="fa-solid fa-shield-halved"></i>
                    Your campus community, your voice.
                </span>

                <button
                    onClick={createPost}
                    disabled={loading || (!content.trim() && !image)}
                >

                    {loading ? (
                        <>
                            <i className="fa-solid fa-spinner fa-spin"></i>
                            Publishing...
                        </>
                    ) : (
                        <>
                            Publish Post
                            <i className="fa-solid fa-arrow-right"></i>
                        </>
                    )}

                </button>

            </div>

        </div>

    );

}

export default CreatePost;
