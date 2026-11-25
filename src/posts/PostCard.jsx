
import { useState } from "react";
import axios from "axios";

function PostCard({ post, onUpdate, onDelete }) {

    const [comment, setComment] = useState("");
    const [showComments, setShowComments] = useState(false);
    const [editing, setEditing] = useState(false);
    const [content, setContent] = useState(post.content || "");

    const user = JSON.parse(localStorage.getItem("user") || "null");

    const userId = user?._id || user?.userid;

    const isOwner =
        post.createdBy?._id?.toString() === userId?.toString() ||
        post.createdBy?.toString() === userId?.toString();

    const isAdmin = user?.role === "admin";

    const liked = post.likes?.some(
        item => (item._id || item).toString() === userId?.toString()
    );

    const headers = {
        Authorization: `Bearer ${user?.token}`
    };

    // LIKE / UNLIKE POST

    const likePost = async () => {

        try {

            await axios.put(
                `http://localhost:8000/post/likePost/${post._id}`,
                {},
                { headers }
            );

            onUpdate();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to like post"
            );

        }
    };

    // ADD COMMENT

    const addComment = async () => {

        if (!comment.trim()) return;

        try {

            await axios.post(
                `http://localhost:8000/post/addComment/${post._id}`,
                { text: comment },
                { headers }
            );

            setComment("");
            onUpdate();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to comment"
            );

        }
    };

    // EDIT POST

    const editPost = async () => {

        if (!content.trim() && !post.image) {
            alert("Post must contain text or an image");
            return;
        }

        try {

            await axios.put(
                `http://localhost:8000/post/editPost/${post._id}`,
                {
                    content,
                    userId,
                    role: user.role
                },
                { headers }
            );

            setEditing(false);
            onUpdate();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to edit post"
            );

        }
    };

    // DELETE POST

    const deletePost = async () => {

        if (!window.confirm("Are you sure you want to delete this post?")) {
            return;
        }

        try {

            await axios.delete(
                `http://localhost:8000/post/deletePost/${post._id}`,
                {
                    headers,
                    data: {
                        userId,
                        role: user.role
                    }
                }
            );

            onDelete(post._id);

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to delete post"
            );

        }
    };

    // SHARE POST

    const sharePost = async () => {

        const url = `${window.location.origin}/posts/${post._id}`;

        try {

            if (navigator.share) {

                await navigator.share({
                    title: "Campus Connect",
                    text: post.content || "Check out this campus post!",
                    url
                });

            } else {

                await navigator.clipboard.writeText(url);

                alert("Post link copied successfully!");

            }

        } catch (error) {

            if (error.name !== "AbortError") {
                alert("Unable to share post");
            }

        }
    };

    const postImage = post.image
        ? `http://localhost:8000${post.image}`
        : "";

    return (

        <div className="post-card">

            {/* POST HEADER */}

            <div className="post-header">

                <div className="post-user-info">

                    <div className="post-avatar">
                        {post.createdBy?.name?.charAt(0).toUpperCase() || "U"}
                    </div>

                    <div className="post-user-details">

                        <h3>
                            {post.createdBy?.name || "Campus User"}
                        </h3>

                        <span className="post-role">
                            {post.createdBy?.role || "User"}
                        </span>

                        <small>
                            <i className="fa-regular fa-clock"></i>
                            {" "}
                            {new Date(post.createdAt).toLocaleString()}
                        </small>

                    </div>

                </div>

                {/* POST OPTIONS */}

                {(isOwner || isAdmin) && (

                    <div className="post-options">

                        {isOwner && !isAdmin && (

                            <button
                                onClick={() => {
                                    setContent(post.content || "");
                                    setEditing(true);
                                }}
                            >
                                <i className="fa-regular fa-pen-to-square"></i>
                                Edit
                            </button>

                        )}

                        <button
                            className="delete-btn"
                            onClick={deletePost}
                        >
                            <i className="fa-regular fa-trash-can"></i>
                            Delete
                        </button>

                    </div>

                )}

            </div>

            {/* POST CONTENT */}

            {editing ? (

                <div className="edit-post">

                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Edit your post..."
                    />

                    <div className="edit-actions">

                        <button onClick={editPost}>
                            <i className="fa-solid fa-check"></i>
                            Save Changes
                        </button>

                        <button
                            onClick={() => {
                                setEditing(false);
                                setContent(post.content || "");
                            }}
                        >
                            Cancel
                        </button>

                    </div>

                </div>

            ) : (

                <>

                    {post.content && (

                        <p className="post-content">
                            {post.content}
                        </p>

                    )}

                    {/* POST IMAGE */}

                    {post.image && (

                        <div className="post-image-container">

                            <img
                                className="post-image"
                                src={postImage}
                                alt="Post attachment"
                                loading="lazy"
                                onClick={() => window.open(
                                    postImage,
                                    "_blank",
                                    "noopener,noreferrer"
                                )}
                            />

                        </div>

                    )}

                </>

            )}

            {/* POST STATISTICS */}

            <div className="post-stats">

                <span>
                    <i className="fa-solid fa-heart"></i>
                    {" "}{post.likes?.length || 0} Likes
                </span>

                <span>
                    {post.comments?.length || 0} Comments
                </span>

            </div>

            {/* POST ACTIONS */}

            <div className="post-actions">

                <button
                    onClick={likePost}
                    className={liked ? "liked" : ""}
                >
                    <i className={liked
                        ? "fa-solid fa-heart"
                        : "fa-regular fa-heart"
                    }></i>

                    {liked ? "Liked" : "Like"}
                </button>

                <button
                    onClick={() => setShowComments(!showComments)}
                >
                    <i className="fa-regular fa-comment"></i>
                    Comment
                </button>

                <button onClick={sharePost}>
                    <i className="fa-solid fa-share-nodes"></i>
                    Share
                </button>

            </div>

            {/* COMMENTS SECTION */}

            {showComments && (

                <div className="comments-section">

                    <h4>
                        <i className="fa-regular fa-comments"></i>
                        {" "}Comments
                    </h4>

                    {post.comments?.length > 0 ? (

                        post.comments.map((item) => (

                            <div key={item._id} className="comment">

                                <div className="comment-avatar">
                                    {item.user?.name?.charAt(0).toUpperCase() || "U"}
                                </div>

                                <div className="comment-content">

                                    <strong>
                                        {item.user?.name || "User"}
                                    </strong>

                                    <p>{item.text}</p>

                                </div>

                            </div>

                        ))

                    ) : (

                        <p className="no-comments">
                            No comments yet. Start the conversation!
                        </p>

                    )}

                    {/* COMMENT INPUT */}

                    <div className="comment-input">

                        <input
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Write a comment..."
                            onKeyDown={(e) => {
                                if (e.key === "Enter") addComment();
                            }}
                        />

                        <button
                            onClick={addComment}
                            disabled={!comment.trim()}
                        >
                            <i className="fa-solid fa-paper-plane"></i>
                            Send
                        </button>

                    </div>

                </div>

            )}

        </div>
    );
}

export default PostCard;
