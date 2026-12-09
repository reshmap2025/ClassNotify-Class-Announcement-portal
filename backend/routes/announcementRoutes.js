
const express = require("express");
const router = express.Router();

const {
    createAnnouncement,
    getAnnouncements
} = require("../controller/announcementController");

// Import Middlewares
const authMiddleware = require("../middleware/authMiddleware");
const authorizedrole = require("../middleware/roleMiddleware");

// Faculty Only - Create Announcement
router.post(
    "/create",
    authMiddleware,
    authorizedrole("faculty"),
    createAnnouncement
);

// Faculty and Student - View Announcements
router.get(
    "/get",
    authMiddleware,
    authorizedrole("faculty", "student"),
    getAnnouncements
);

module.exports = router;
