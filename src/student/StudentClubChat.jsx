
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import socket from "../socket/socket";
import "./StudentClubChat.css";

const API = "https://campushub-backend-5dea.onrender.com";

function StudentClubChat() {

    const userId = localStorage.getItem("userid");

    const [clubs, setClubs] = useState([]);
    const [selectedClub, setSelectedClub] = useState(null);

    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
    const [search, setSearch] = useState("");

    const [loadingClubs, setLoadingClubs] = useState(true);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const [sending, setSending] = useState(false);

    const [error, setError] = useState("");
    const [chatError, setChatError] = useState("");

    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    // Fetch student's joined clubs
    useEffect(() => {

        const fetchMyClubs = async () => {

            try {

                const response = await axios.get(
                    `${API}/club/allClub`
                );

                const allClubs =
                    response.data.clubs || response.data;

                const myClubs = allClubs.filter((club) =>
                    club.members?.some((member) => {

                        const memberId =
                            member?._id || member;

                        return String(memberId) === String(userId);

                    })
                );

                setClubs(myClubs);

                if (myClubs.length > 0) {
                    setSelectedClub(myClubs[0]);
                }

            } catch (err) {

                console.log("Club fetch error:", err);
                setError("Unable to load your clubs.");

            } finally {

                setLoadingClubs(false);

            }

        };

        if (userId) {
            fetchMyClubs();
        } else {
            setError("Please login to access club chat.");
            setLoadingClubs(false);
        }

    }, [userId]);

    // Fetch messages and connect Socket.IO
    useEffect(() => {

        if (!selectedClub || !userId) return;

        let active = true;

        const clubId = selectedClub._id;

        setMessages([]);
        setChatError("");
        setLoadingMessages(true);

        const fetchMessages = async () => {

            try {

                const response = await axios.get(
                    `${API}/club/clubs/${clubId}/messages`,
                    {
                        params: { userId }
                    }
                );

                if (active) {
                    setMessages(response.data.messages || []);
                }

            } catch (err) {

                console.log("Message fetch error:", err);

                if (active) {
                    setChatError(
                        err.response?.data?.message ||
                        "Unable to load messages."
                    );
                }

            } finally {

                if (active) {
                    setLoadingMessages(false);
                }

            }

        };

        // Join selected club room
        const joinRoom = () => {

            socket.emit("joinClub", {
                clubId,
                userId
            });

        };

        // Receive new messages
        const receiveMessage = (newMessage) => {

            if (!active) return;

            setMessages((prev) => {

                const exists = prev.some(
                    (item) => item._id === newMessage._id
                );

                if (exists) return prev;

                return [...prev, newMessage];

            });

        };

        const handleChatError = (err) => {
            console.error("Chat error:", err);
            setChatError("Unable to connect to club chat.");
        };

        socket.on("newMessage", receiveMessage);
        socket.on("connect", joinRoom);
        socket.on("chatError", handleChatError);

        if (!socket.connected) {
            socket.connect();
        } else {
            joinRoom();
        }

        fetchMessages();

        return () => {

            active = false;

            socket.off("newMessage", receiveMessage);
            socket.off("connect", joinRoom);
            socket.off("chatError", handleChatError);

            if (socket.connected) {
                socket.emit("leaveClub", clubId);
            }

        };

    }, [selectedClub?._id, userId]);

    // Auto scroll
    useEffect(() => {

        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages]);

    // Send message
    const handleSendMessage = async (e) => {

        e.preventDefault();

        if (!message.trim() || !selectedClub || sending) {
            return;
        }

        const messageText = message.trim();

        setSending(true);

        try {

            await axios.post(
                `${API}/club/clubs/${selectedClub._id}/messages`,
                {
                    userId,
                    message: messageText
                }
            );

            setMessage("");

            inputRef.current?.focus();

        } catch (err) {

            console.log("Send message error:", err);

            alert(
                err.response?.data?.message ||
                "Unable to send message."
            );

        } finally {

            setSending(false);

        }

    };

    // Search clubs
    const filteredClubs = clubs.filter((club) =>
        club.clubName?.toLowerCase().includes(search.toLowerCase())
    );

    // Time format
    const formatTime = (date) => {

        if (!date) return "";

        return new Date(date).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

    };

    // Date format
    const formatDate = (date) => {

        if (!date) return "";

        const messageDate = new Date(date);
        const today = new Date();

        if (messageDate.toDateString() === today.toDateString()) {
            return "Today";
        }

        return messageDate.toLocaleDateString([], {
            day: "numeric",
            month: "short",
            year: "numeric"
        });

    };

    return (

        <div className="club-chat-page">

            <div className="club-chat-container">

                {/* SIDEBAR */}

                <aside className="club-chat-sidebar">

                    <div className="chat-brand">

                        <div className="brand-icon">
                            <i className="fa-solid fa-comments"></i>
                        </div>

                        <div>
                            <h2>Campus Connect</h2>
                            <span>Community Messages</span>
                        </div>

                    </div>

                    <div className="sidebar-title">

                        <div>
                            <h3>Your Communities</h3>
                            <p>Connect with your club members</p>
                        </div>

                        <span className="total-clubs">
                            {clubs.length}
                        </span>

                    </div>

                    {/* SEARCH */}

                    <div className="club-search">

                        <i className="fa-solid fa-magnifying-glass"></i>

                        <input
                            type="text"
                            placeholder="Search your clubs..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>

                    {/* CLUB LIST */}

                    <div className="club-chat-list">

                        {loadingClubs ? (

                            <div className="chat-state">
                                <div className="chat-spinner"></div>
                                <p>Loading your communities...</p>
                            </div>

                        ) : error && clubs.length === 0 ? (

                            <div className="chat-state">
                                <i className="fa-solid fa-circle-exclamation"></i>
                                <p>{error}</p>
                            </div>

                        ) : clubs.length === 0 ? (

                            <div className="chat-state">

                                <div className="empty-icon">
                                    <i className="fa-solid fa-users"></i>
                                </div>

                                <h4>No clubs yet</h4>

                                <p>
                                    Join a campus club to start
                                    connecting with members.
                                </p>

                            </div>

                        ) : filteredClubs.length === 0 ? (

                            <div className="chat-state">
                                <i className="fa-solid fa-magnifying-glass"></i>
                                <p>No matching clubs found.</p>
                            </div>

                        ) : (

                            filteredClubs.map((club) => (

                                <button
                                    type="button"
                                    key={club._id}
                                    className={`club-chat-item ${
                                        selectedClub?._id === club._id
                                            ? "selected-club"
                                            : ""
                                    }`}
                                    onClick={() => {
                                        setSelectedClub(club);
                                        setChatError("");
                                    }}
                                >

                                    <div className="club-chat-avatar">
                                        {club.clubName?.charAt(0).toUpperCase()}
                                    </div>

                                    <div className="club-chat-details">

                                        <h4>{club.clubName}</h4>

                                        <p>
                                            {club.description ||
                                                "Welcome to club community"}
                                        </p>

                                    </div>

                                    {selectedClub?._id === club._id && (
                                        <div className="active-indicator"></div>
                                    )}

                                </button>

                            ))

                        )}

                    </div>

                    <div className="sidebar-footer">

                        <i className="fa-solid fa-shield-halved"></i>

                        <span>
                            Your campus. Your community.
                        </span>

                    </div>

                </aside>

                {/* MAIN CHAT */}

                <main className="club-chat-main">

                    {selectedClub ? (

                        <>

                            {/* CHAT HEADER */}

                            <header className="club-conversation-header">

                                <div className="header-club-info">

                                    <div className="header-avatar">
                                        {selectedClub.clubName
                                            ?.charAt(0).toUpperCase()}
                                    </div>

                                    <div>
                                        <h2>{selectedClub.clubName}</h2>

                                        <p>
                                            <span className="online-dot"></span>
                                            {selectedClub.members?.length || 0}
                                            {" "}Club Members
                                        </p>
                                    </div>

                                </div>

                                <div className="header-right">

                                    <div className="chat-status">
                                        <i className="fa-solid fa-lock"></i>
                                        Club Community
                                    </div>

                                </div>

                            </header>

                            {/* MESSAGES */}

                            <section className="club-conversation-body">

                                <div className="chat-date-label">
                                    <span>Community Conversation</span>
                                </div>

                                {loadingMessages ? (

                                    <div className="chat-state">
                                        <div className="chat-spinner"></div>
                                        <p>Loading messages...</p>
                                    </div>

                                ) : chatError ? (

                                    <div className="chat-state">
                                        <i className="fa-solid fa-circle-exclamation"></i>
                                        <p>{chatError}</p>
                                    </div>

                                ) : messages.length === 0 ? (

                                    <div className="chat-welcome">

                                        <div className="welcome-chat-icon">
                                            <i className="fa-solid fa-comments"></i>
                                        </div>

                                        <h2>Welcome to {selectedClub.clubName}</h2>

                                        <p>
                                            This is the beginning of your
                                            club conversation.
                                        </p>

                                        <span>
                                            Send your first message and
                                            connect with your community.
                                        </span>

                                    </div>

                                ) : (

                                    <div className="messages-list">

                                        {messages.map((msg, index) => {

                                            const senderId =
                                                msg.senderId?._id ||
                                                msg.senderId;

                                            const isMine =
                                                String(senderId) ===
                                                String(userId);

                                            const previousMessage =
                                                messages[index - 1];

                                            const showDate =
                                                !previousMessage ||
                                                formatDate(previousMessage.createdAt) !==
                                                formatDate(msg.createdAt);

                                            return (

                                                <div key={msg._id || index}>

                                                    {showDate && (
                                                        <div className="message-date">
                                                            <span>
                                                                {formatDate(msg.createdAt)}
                                                            </span>
                                                        </div>
                                                    )}

                                                    <div className={`message-row ${
                                                        isMine ? "my-message" : "other-message"
                                                    }`}>

                                                        {!isMine && (
                                                            <div className="sender-avatar">
                                                                {(msg.senderId?.name || "S")
                                                                    .charAt(0)
                                                                    .toUpperCase()}
                                                            </div>
                                                        )}

                                                        <div className="message-bubble">

                                                            {!isMine && (
                                                                <h5>
                                                                    {msg.senderId?.name ||
                                                                        "Student"}
                                                                </h5>
                                                            )}

                                                            <p>{msg.message}</p>

                                                            <span className="message-time">
                                                                {formatTime(msg.createdAt)}
                                                                {isMine && (
                                                                    <i className="fa-solid fa-check-double"></i>
                                                                )}
                                                            </span>

                                                        </div>

                                                    </div>

                                                </div>

                                            );

                                        })}

                                    </div>

                                )}

                                <div ref={messagesEndRef}></div>

                            </section>

                            {/* MESSAGE INPUT */}

                            <footer className="club-message-footer">

                                <form
                                    className="club-message-form"
                                    onSubmit={handleSendMessage}
                                >

                                    <input
                                        ref={inputRef}
                                        type="text"
                                        placeholder={`Message ${selectedClub.clubName}...`}
                                        value={message}
                                        onChange={(e) =>
                                            setMessage(e.target.value)
                                        }
                                        maxLength={2000}
                                        disabled={sending}
                                    />

                                    <button
                                        type="submit"
                                        disabled={!message.trim() || sending}
                                        title="Send message"
                                    >
                                        {sending ? (
                                            <i className="fa-solid fa-spinner fa-spin"></i>
                                        ) : (
                                            <i className="fa-solid fa-paper-plane"></i>
                                        )}
                                    </button>

                                </form>

                                <p className="message-footer-note">
                                    <i className="fa-solid fa-circle-info"></i>
                                    Be respectful and keep your community friendly.
                                </p>

                            </footer>

                        </>

                    ) : (

                        <div className="chat-no-selection">

                            <div className="no-selection-icon">
                                <i className="fa-solid fa-message"></i>
                            </div>

                            <h2>Your Campus Community</h2>

                            <p>
                                Select a club from the sidebar to
                                start a conversation.
                            </p>

                            <span>
                                Stay connected. Share ideas. Grow together.
                            </span>

                        </div>

                    )}

                </main>

            </div>

        </div>

    );

}

export default StudentClubChat;
