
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


router.post("/register", registerUser);


router.post("/login", loginUser);


router.get(
    "/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);


router.get("/:id", authmiddleware, getuserbyId);


router.put("/:id", authmiddleware, updateuserprofile);


router.post(
    "/upload-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
);


router.get(
    "/photo",
    authmiddleware,
    getProfilePhoto
);

module.exports = router;
