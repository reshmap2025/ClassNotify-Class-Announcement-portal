
const express = require("express")
const cors = require("cors")

const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()

connectDB()

const userRoutes = require("./routes/userRoutes")
const announcementRoutes = require("./routes/announcementRoutes")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/users", userRoutes);
app.use("/api/announcements", announcementRoutes);

app.get("/api/get", (req, res) =>{
    res.status(200).json({
        success: true,
        message:"ok success"
    })
})

app.listen(process.env.PORT || 5001, () => {
    console.log("server is running on the port", process.env.PORT || 5001)
})

