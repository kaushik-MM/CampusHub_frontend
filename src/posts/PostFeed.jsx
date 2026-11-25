
import { useEffect, useState } from "react";
import axios from "axios";

import CreatePost from "./CreatePost";
import PostCard from "./Postcard";

function PostFeed() {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const token = user?.token;

    // FETCH ALL POSTS
    const fetchPosts = async () => {

        try {

            const response = await axios.get(
                "http://localhost:8000/post/allPosts",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setPosts(response.data);

        } catch (error) {

            console.error("Error fetching posts:", error);

        } finally {

            setLoading(false);

        }
    };

    // LOAD POSTS
    useEffect(() => {

        fetchPosts();

    }, [token]);

    // ADD NEW POST
    const handleNewPost = (newPost) => {

        setPosts(prev => [newPost, ...prev]);

    };

    // DELETE POST
    const handleDelete = (id) => {

        setPosts(prev =>
            prev.filter(post => post._id !== id)
        );

    };

    // LOADING SCREEN
    if (loading) {

        return (

            <div className="feed-status">

                <div className="feed-spinner"></div>

                <h3>Loading Campus Feed</h3>

                <p>
                    Getting the latest campus updates...
                </p>

            </div>

        );

    }

    return (

        <div className="post-feed">

            {/* FEED HEADING */}

            <div className="feed-heading">

                <div className="feed-heading-icon">
                    <i className="fa-solid fa-users"></i>
                </div>

                <div>

                    <h2>Campus Connect Feed</h2>

                    <p>
                        Discover what's happening in your campus community.
                    </p>

                </div>

            </div>


            {/* CREATE POST */}

            {user?.role !== "admin" && (

                <CreatePost
                    onPostCreated={handleNewPost}
                />

            )}


            {/* EMPTY POST MESSAGE */}

            {posts.length === 0 ? (

                <div className="empty-feed">

                    <div className="empty-feed-icon">

                        <i className="fa-regular fa-newspaper"></i>

                    </div>

                    <h3>No Posts Available</h3>

                    <p>
                        There are currently no posts in your campus
                        community. Be the first to share something!
                    </p>

                </div>

            ) : (

                /* DISPLAY POSTS */

                posts.map(post => (

                    <PostCard
                        key={post._id}
                        post={post}
                        onUpdate={fetchPosts}
                        onDelete={handleDelete}
                    />

                ))

            )}

        </div>

    );

}

export default PostFeed;
