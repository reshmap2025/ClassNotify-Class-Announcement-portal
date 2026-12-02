
const User = require("../models/user")
const bcrypt = require("bcryptjs")

const registerUser = async (req, res) => {
    try {
        const { name, email, password, role, department, year, section } = req.body

        if (!name || !email || !password || !role || !department) {
            return res.status(400).json({
                success: false,
                message: "Every field required"
            })
        }

       if (!["student", "faculty", "admin"].includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user role"
            })
        }

        if (role === "student" && (!year || !section)) {
            return res.status(400).json({
                success: false,
                message: "Year and section required"
            })
        }

        const existinguser = await User.findOne({ email })

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "User already exist"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const data = new User({
            name,
            email,
            password: hashedPassword,
            role,
            department,
            year: role === "student" ? year : undefined,
            section: role === "student" ? section : undefined
        })

        await data.save()

        res.status(200).json({
            success: true,
            message: "Register successfully"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Registration failed",
            data: error.message
        })
    }
}


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password required"
            })
        }

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "No user found"
            })
        }

        const passwordMatch = await bcrypt.compare(password, user.password)

        if (!passwordMatch) {
            return res.status(400).json({
                success: false,
                message: "Password is wrong"
            })
        }

        res.status(200).json({
            success: true,
            message: "Login success",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                department: user.department,
                year: user.year,
                section: user.section
            }
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = { registerUser, loginUser }
