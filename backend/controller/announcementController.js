
const Announcement = require("../models/announcement")

const createAnnouncement = async (req, res) => {
    try {
        const { title, description, department, year, section, postedBy } = req.body

        if (!title || !description || !department || !year || !section || !postedBy) {
            return res.status(400).json({
                success: false,
                message: "Every field required"
            })
        }

        const data = new Announcement({
            title,
            description,
            department,
            year,
            section,
            postedBy
        })

        await data.save()

        return res.status(201).json({
            success: true,
            message: "Announcement created successfully",
            data: data
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Announcement creation failed",
            data: error.message
        })
    }
}


const getAnnouncements = async (req, res) => {
    try {
        const { department, year, section } = req.query

        let filter = {}

        if (department) {
            filter.department = department
        }

        if (year) {
            filter.year = year
        }

        if (section) {
            filter.section = section
        }

        const data = await Announcement.find(filter).sort({ createdAt: -1 })

        return res.status(200).json({
            success: true,
            message: "Announcements fetched successfully",
            data: data
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch announcements",
            data: error.message
        })
    }
}


module.exports = { createAnnouncement, getAnnouncements }
