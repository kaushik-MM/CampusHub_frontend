import { io } from "socket.io-client";

const socket = io("https://campushub-backend-5dea.onrender.com", {
    autoConnect: false
});

export default socket;
