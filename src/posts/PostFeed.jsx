
import { useEffect, useState } from "react";
import axios from "axios";

import CreatePost from "./CreatePost";
import PostCard from "./Postcard";

function PostFeed() {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    const role = localStorage.getItem("role");

    // FETCH ALL POSTS
    const fetchPosts = async () => {

        try {

            const response = await axios.get(
                "http://localhost:400/post/allPosts"
            );

            setPosts(
                Array.isArray(response.data)
                    ? response.data
                    : response.data.posts || []
            );

        } catch (error) {

            console.log(
                "Fetch Posts Error:",
                error.response?.data || error
            );

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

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

            {role !== "admin" && (

                <CreatePost
                    onPostCreated={handleNewPost}
                />

            )}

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
