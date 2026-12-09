
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getusers,
    getuserbyId,
    updateuserprofile,
    uploadProfilePhoto,
    getProfilePhoto
} = require("../controller/userController");

const authmiddleware = require("../middleware/authMiddleware");
const authorizedrole = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Get all users - Admin only
router.get(
    "/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

// Get user by ID
router.get("/:id", authmiddleware, getuserbyId);

// Update user profile
router.put("/:id", authmiddleware, updateuserprofile);

// Upload profile photo
router.post(
    "/upload-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
);

// Get profile photo
router.get(
    "/photo",
    authmiddleware,
    getProfilePhoto
);

module.exports = router;
