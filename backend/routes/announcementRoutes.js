
const express = require("express");

const router = express.Router();

const {
    createAnnouncement,
    getAnnouncements
} = require("../controller/announcementController");

router.post("/create", createAnnouncement);

router.get("/get", getAnnouncements);

module.exports = router;
