const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const announcementRoutes = require("./routes/announcementRoutes");

const authMiddleware = require("./middleware/authMiddleware");
const roleMiddleware = require("./middleware/roleMiddleware");
const errorHandlingMiddleware = require("./middleware/errorHandlingMiddleware");
const rateLimitMiddleware = require("./middleware/rateLimitMiddleware");

dotenv.config();

connectDB();

const app = express();

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());


app.use(rateLimitMiddleware);

app.use("/api/users", userRoutes);
app.use("/api/announcements", announcementRoutes);

app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok success"
    });
});


app.use(errorHandlingMiddleware);

if (process.env.NODE_ENV !== "production") {
    app.listen(process.env.PORT || 5001, () => {
        console.log("server is running on the port", process.env.PORT || 5001);
    });
}

module.exports = app;
