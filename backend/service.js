
const express = require("express")
const cors = require("cors")

const connectDB = require("./config/db")
const dotenv = require("dotenv")

dotenv.config()

const errorhandlingmiddleware = require("./middleware/errorhandlingMiddleware")
const ratelimit = require("./middleware/ratelimitMiddleware")

const userRoutes = require("./routes/userRoutes")
const announcementRoutes = require("./routes/announcementRoutes")

connectDB()

const app = express()

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:5176"
]

const corsOptions = {
    origin: function (origin, callback) {

        if (!origin) {
            return callback(null, true)
        }

        if (allowedOrigins.includes(origin)) {
            callback(null, true)
        } else {
            callback(new Error("Not allowed by CORS"))
        }
    },

    methods: ["GET", "POST", "PUT", "DELETE"],

    allowedHeaders: ["Content-Type", "Authorization"]
}

app.use(cors(corsOptions))

app.use(express.json())

app.use(ratelimit)


app.use("/api/users", userRoutes)

app.use("/api/announcements", announcementRoutes)


app.get("/api/get", (req, res) => {

    res.status(200).json({
        success: true,
        message: "ok success"
    })

})


app.use(errorhandlingmiddleware)


app.listen(process.env.PORT || 5001, () => {

    console.log(
        "server is running on the port",
        process.env.PORT || 5001
    )

})
