const jwt = require("jsonwebtoken")

const adminChecker = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1]

        if (!token) {
            return res.status(401).json({ message: "Token topilmadi" })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded

        if (decoded.role !== "admin") {
            return res.status(403).json({ message: "Ruxsat etilmagan! Faqat admin bajarishi mumkin" })
        }

        next()

    } catch (error) {
        res.status(401).json({ message: "Token noto`g`ri yoki muddati tugagan" })
    }
}

module.exports = adminChecker
