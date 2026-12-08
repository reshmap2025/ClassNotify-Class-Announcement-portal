
const Announcement = require("../models/announcement");

const createAnnouncement = async (req, res) => {

    try {

        const { title, description, department, year, section, postedBy } = req.body;

        if (!title || !description || !department || !year || !section || !postedBy) {
            return res.status(400).json({
                success: false,
                message: "Every field required"
            });
        }

        const data = new Announcement({
            title,
            description,
            department,
            year,
            section,
            postedBy
        });

        await data.save();

        res.status(201).json({
            success: true,
            message: "Announcement created successfully",
            data: data
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


const getAnnouncements = async (req, res) => {

    try {

        const { department, year, section } = req.query;

        const data = await Announcement.find({
            department: department,
            year: year,
            section: section
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Announcements fetched successfully",
            data: data
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


module.exports = {
    createAnnouncement,
    getAnnouncements
};
