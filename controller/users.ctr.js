const { registerValidator, loginValidator } = require("../validator/users.validate")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const UserSchema = require("../schema/users.schema")
const generateTokens = require("../utils/token")

// REGISTER
const register = async (req, res) => {
    try {
        const { error } = registerValidator(req.body)
        if (error) return res.status(400).json({ message: error.message })

        const { username, email, password } = req.body

        const foundedUser = await UserSchema.findOne({ email })
        if (foundedUser) return res.status(400).json({ message: "User already exists" })

        const hashPassword = await bcrypt.hash(password, 8)

        const newUser = await UserSchema.create({
            username,
            email,
            role: "user",
            password: hashPassword
        })

        const tokens = generateTokens(newUser)

        // refresh token db ga saqlaymiz
        newUser.refreshToken = tokens.refreshToken
        await newUser.save()

        res.status(201).json({ message: "Registered", ...tokens })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// LOGIN
const login = async (req, res) => {
    try {
        const { error } = loginValidator(req.body)
        if (error) return res.status(400).json({ message: error.message })

        const { email, password } = req.body

        const foundedUser = await UserSchema.findOne({ email })
        if (!foundedUser) return res.status(400).json({ message: "User not found" })

        const decode = await bcrypt.compare(password, foundedUser.password)
        if (!decode) return res.status(401).json({ message: "Invalid password" })

        const tokens = generateTokens(foundedUser)
        foundedUser.refreshToken = tokens.refreshToken
        await foundedUser.save()

        res.status(200).json({ message: "Success", ...tokens })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// LOGOUT
const logout = async (req, res) => {
    try {
        const { id } = req.user
        const user = await UserSchema.findById(id)
        if (!user) return res.status(404).json({ message: "User not found" })

        user.refreshToken = null
        await user.save()

        res.status(200).json({ message: "Logged out" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// REFRESH
const refresh = async (req, res) => {
    try {
        const { refreshToken } = req.body
        if (!refreshToken) return res.status(401).json({ message: "Token required" })

        const user = await UserSchema.findOne({ refreshToken })
        if (!user) return res.status(403).json({ message: "Invalid refresh token" })

        jwt.verify(refreshToken, process.env.JWT_REFRESH, (err, decoded) => {
            if (err) return res.status(403).json({ message: "Token expired or invalid" })

            const tokens = generateTokens(user)
            user.refreshToken = tokens.refreshToken
            user.save()

            res.status(200).json(tokens)
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = { register, login, logout, refresh }
