
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const announcementRoutes = require("./routes/announcementRoutes");

// Import Middlewares
const authMiddleware = require("./middleware/authMiddleware");
const roleMiddleware = require("./middleware/roleMiddleware");
const errorHandlingMiddleware = require("./middleware/errorHandlingMiddleware");
const rateLimitMiddleware = require("./middleware/rateLimitMiddleware");

dotenv.config();

connectDB();

const app = express();

// CORS Configuration
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:5176"
];

const corsOptions = {
    origin: function (origin, callback) {

        if (!origin) {
            return callback(null, true);
        }

        if (allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },

    methods: ["GET", "POST", "PUT", "DELETE"],

    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));

app.use(express.json());

// Rate Limit Middleware
app.use(rateLimitMiddleware);

// API Routes
app.use("/api/users", userRoutes);

app.use("/api/announcements", announcementRoutes);

// Test API
app.get("/api/get", (req, res) => {

    res.status(200).json({
        success: true,
        message: "ok success"
    });

});

// Error Handling Middleware (must be last)
app.use(errorHandlingMiddleware);

// Start Server
app.listen(process.env.PORT || 5001, () => {

    console.log(
        "server is running on the port",
        process.env.PORT || 5001
    );

});
