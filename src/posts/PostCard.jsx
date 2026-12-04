
import { useState } from "react";
import axios from "axios";

function PostCard({ post, onUpdate, onDelete }) {

    const [comment, setComment] = useState("");
    const [showComments, setShowComments] = useState(false);
    const [editing, setEditing] = useState(false);
    const [content, setContent] = useState(post.content || "");
    const [loadingLike, setLoadingLike] = useState(false);
    const [loadingComment, setLoadingComment] = useState(false);

    const userId = localStorage.getItem("userid");
    const role = localStorage.getItem("role");

    const isOwner =
        post.createdBy?._id?.toString() === userId ||
        post.createdBy?.toString() === userId;

    const isAdmin = role?.toLowerCase() === "admin";

    const liked = post.likes?.some(
        item => (item._id || item).toString() === userId
    );

    const postImage = post.image
        ? post.image.startsWith("http")
            ? post.image
            : `http://localhost:400/${post.image.replace(/^\/+/, "")}`
        : "";

    // USER VALIDATION
    const checkUser = () => {

        if (!userId) {
            alert("User ID not found. Please login again.");
            return false;
        }

        return true;
    };


    // LIKE / UNLIKE POST
    const likePost = async () => {

        if (!checkUser() || loadingLike) return;

        setLoadingLike(true);

        try {

            const response = await axios.put(
                `http://localhost:400/post/likePost/${post._id}`,
                {
                    userid: userId
                }
            );

            console.log("Like Response:", response.data);

            await onUpdate();

        } catch (error) {

            console.log("Like Error:", error.response?.data || error);

            alert(
                error.response?.data?.message ||
                "Unable to like post"
            );

        } finally {

            setLoadingLike(false);

        }

    };


    // ADD COMMENT
    const addComment = async () => {

        if (!checkUser()) return;

        if (!comment.trim()) {
            alert("Please write a comment");
            return;
        }

        if (loadingComment) return;

        setLoadingComment(true);

        try {

            const response = await axios.post(
                `http://localhost:400/post/addComment/${post._id}`,
                {
                    userid: userId,
                    text: comment.trim()
                }
            );

            console.log("Comment Response:", response.data);

            setComment("");

            await onUpdate();

        } catch (error) {

            console.log("Comment Error:", error.response?.data || error);

            alert(
                error.response?.data?.message ||
                "Unable to add comment"
            );

        } finally {

            setLoadingComment(false);

        }

    };


    // DELETE COMMENT
    const deleteComment = async (commentId) => {

        if (!checkUser()) return;

        if (!window.confirm("Delete this comment?")) return;

        try {

            await axios.delete(
                `http://localhost:400/post/deleteComment/${post._id}/${commentId}`,
                {
                    data: {
                        userid: userId
                    }
                }
            );

            await onUpdate();

        } catch (error) {

            console.log("Delete Comment Error:", error.response?.data || error);

            alert(
                error.response?.data?.message ||
                "Unable to delete comment"
            );

        }

    };


    // EDIT POST
    const editPost = async () => {

        if (!checkUser()) return;

        if (!content.trim() && !post.image) {
            alert("Post must contain text or an image");
            return;
        }

        try {

            const response = await axios.put(
                `http://localhost:400/post/editPost/${post._id}`,
                {
                    content: content,
                    userid: userId
                }
            );

            console.log("Edit Response:", response.data);

            setEditing(false);

            await onUpdate();

            alert("Post updated successfully");

        } catch (error) {

            console.log("Edit Error:", error.response?.data || error);

            alert(
                error.response?.data?.message ||
                "Unable to edit post"
            );

        }

    };


    // DELETE POST
    const deletePost = async () => {

        if (!checkUser()) return;

        if (!window.confirm("Are you sure you want to delete this post?")) {
            return;
        }

        try {

            await axios.delete(
                `http://localhost:400/post/deletePost/${post._id}`,
                {
                    data: {
                        userid: userId
                    }
                }
            );

            onDelete(post._id);

        } catch (error) {

            console.log("Delete Error:", error.response?.data || error);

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
                    url: url
                });

            } else {

                await navigator.clipboard.writeText(url);

                alert("Post link copied successfully!");

            }

        } catch (error) {

            if (error.name === "AbortError") return;

            console.log("Native Share Error:", error);

            try {

                await navigator.clipboard.writeText(url);

                alert("Post link copied successfully!");

            } catch (copyError) {

                console.log("Copy Error:", copyError);

                alert("Unable to share or copy post link.");

            }

        }

    };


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
                                onError={() => {
                                    console.log(
                                        "Unable to load image:",
                                        postImage
                                    );
                                }}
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
                    disabled={loadingLike}
                >
                    <i className={liked
                        ? "fa-solid fa-heart"
                        : "fa-regular fa-heart"
                    }></i>

                    {loadingLike
                        ? "Please wait..."
                        : liked ? "Liked" : "Like"
                    }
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

                                    {(item.user?._id?.toString() === userId ||
                                        isAdmin) && (

                                        <button
                                            type="button"
                                            onClick={() => deleteComment(item._id)}
                                            title="Delete comment"
                                        >
                                            Delete
                                        </button>

                                    )}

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
                            maxLength={1000}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") addComment();
                            }}
                        />

                        <button
                            onClick={addComment}
                            disabled={!comment.trim() || loadingComment}
                        >
                            <i className="fa-solid fa-paper-plane"></i>
                            {loadingComment ? "Sending..." : "Send"}
                        </button>

                    </div>

                </div>

            )}

        </div>

    );

}

export default PostCard;
