const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const notesRouter = require("./routes/notes");

dotenv.config();
const app = express();

// FIX CORS - Allow your frontend origin
app.use(cors({
    origin: "http://localhost:5173",  // Your Vite frontend URL
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// Root route
app.get("/", (req, res) => res.send("Note API UP And Running"));

// API routes
app.use("/api/notes", notesRouter);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGODB_URI;

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => console.error("MongoDB connection error:", err));