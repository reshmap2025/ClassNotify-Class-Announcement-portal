
const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema({
    title: String,
    description: String,
    department: String,
    year: String,
    section: String,
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model("Announcement", announcementSchema);
