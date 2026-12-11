const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const announcementRoutes = require("./routes/announcementRoutes");
const errorHandlingMiddleware = require("./middleware/errorHandlingMiddleware");
const rateLimitMiddleware = require("./middleware/rateLimitMiddleware");

dotenv.config();

const app = express();
app.set("trust proxy", 1);

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://" + "classnotify-class-announcement-port.vercel.app"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(rateLimitMiddleware);

connectDB();

app.use("/api/users", userRoutes);
app.use("/api/announcements", announcementRoutes);

app.get("/api/get", (req, res) => {
    res.status(200).json({ success: true, message: "ok success" });
});

app.use(errorHandlingMiddleware);

app.listen(process.env.PORT || 5001, () => {
    console.log("server is running on the port", process.env.PORT || 5001);
});

module.exports = app;
