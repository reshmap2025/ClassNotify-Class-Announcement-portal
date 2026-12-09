
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const {
  PutObjectCommand,
  GetObjectCommand
} = require("@aws-sdk/client-s3");

const crypto = require("crypto");
const s3 = require("../config/s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

// REGISTER USER
const registerUser = async (req, res, next) => {
  try {
    const {
      name,
      email,
      password,
      role,
      department
    } = req.body;

    if (!name || !email || !password || !role || !department) {
      return res.status(400).json({
        success: false,
        message: "Every field is required"
      });
    }

    if (!["admin", "student"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role"
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      department
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        department: newUser.department
      }
    });

  } catch (error) {
    next(error);
  }
};


// LOGIN USER
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department
      }
    });

  } catch (error) {
    next(error);
  }
};


// GET ALL USERS
const getusers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");

    return res.status(200).json({
      success: true,
      message: "Data fetched successfully",
      data: users
    });

  } catch (error) {
    next(error);
  }
};


// GET LOGGED-IN USER
const getuserbyId = async (req, res, next) => {
  try {
    const userdata = await User.findById(req.user.id)
      .select("-password");

    if (!userdata) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "User data fetched successfully",
      data: userdata
    });

  } catch (error) {
    next(error);
  }
};


// UPDATE LOGGED-IN USER PROFILE
const updateuserprofile = async (req, res, next) => {
  try {
    const { name, email, department } = req.body;

    const update = {};

    if (name !== undefined) update.name = name;
    if (email !== undefined) update.email = email;
    if (department !== undefined) update.department = department;

    if (Object.keys(update).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one field to update"
      });
    }

    if (email) {
      const existingUser = await User.findOne({
        email,
        _id: { $ne: req.user.id }
      });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: "Email already in use"
        });
      }
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      update,
      {
        new: true,
        runValidators: true
      }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: updatedUser
    });

  } catch (error) {
    next(error);
  }
};


// UPLOAD PROFILE PHOTO TO AWS S3
const uploadProfilePhoto = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image"
      });
    }

    const fileExtension = req.file.mimetype.split("/")[1];

    const fileName =
      `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

    const command = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: fileName,
      Body: req.file.buffer,
      ContentType: req.file.mimetype
    });

    await s3.send(command);

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      {
        profilePhotoKey: fileName
      },
      {
        new: true
      }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile photo uploaded successfully",
      imageKey: fileName
    });

  } catch (error) {
    next(error);
  }
};


// GET PROFILE PHOTO URL
const getProfilePhoto = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (!user.profilePhotoKey) {
      return res.status(404).json({
        success: false,
        message: "Profile photo not found"
      });
    }

    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: user.profilePhotoKey
    });

    const imageUrl = await getSignedUrl(
      s3,
      command,
      {
        expiresIn: 3600
      }
    );

    return res.status(200).json({
      success: true,
      message: "Profile photo retrieved successfully",
      imageUrl
    });

  } catch (error) {
    next(error);
  }
};


// EXPORT ALL FUNCTIONS
module.exports = {
  registerUser,
  loginUser,
  getusers,
  getuserbyId,
  updateuserprofile,
  uploadProfilePhoto,
  getProfilePhoto
};
