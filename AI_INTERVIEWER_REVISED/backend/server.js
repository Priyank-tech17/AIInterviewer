import express from "express";
import http from "http";
import dotenv from "dotenv";
import cors from "cors";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";


// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.resolve(__dirname, "../.env")
});


// Create Express app
const app = express();


// Create HTTP server
const server = http.createServer(app);


// Allowed frontend URLs
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174"
];


// CORS
app.use(
    cors({
        origin: allowedOrigins,
        credentials: true
    })
);


// Read JSON data from requests
app.use(express.json());


// Read form data
app.use(express.urlencoded({ extended: true }));


// Socket.IO
const io = new Server(server, {
    cors: {
        origin: allowedOrigins,
        credentials: true
    }
});


// Make Socket.IO available in controllers
app.set("io", io);


// Test route
app.get("/", (req, res) => {
    res.json({
        message: "AI Interviewer API is running"
    });
});


// API routes
app.use("/api/users", userRoutes);
app.use("/api/sessions", sessionRoutes);


// Socket.IO connection
io.on("connection", (socket) => {

    console.log("User connected:", socket.id);

    const userId = socket.handshake.query.userId;

    if (userId) {
        socket.join(userId);
        console.log("User joined room:", userId);
    }

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});


// Error handling
app.use(notFound);
app.use(errorHandler);


// Server port
const PORT = process.env.PORT || 5000;


// Start server
const startServer = async () => {

    try {

        await connectDB();

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log(`http://localhost:${PORT}`);
        });

    } catch (error) {

        console.error("Server failed to start:", error.message);

        process.exit(1);
    }
};


startServer();