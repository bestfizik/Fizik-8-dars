const jwt = require("jsonwebtoken")

const generateTokens = (user) => {
    const payload = { id: user._id, email: user.email, role: user.role }

    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "15m" })
    const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH, { expiresIn: "7d" })

    return { accessToken, refreshToken }
}

module.exports = generateTokens
