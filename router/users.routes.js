const { Router } = require("express")
const { register, login, logout, refresh } = require("../controller/users.ctr")
const authMiddleware = require("../middleware/auth.middleware")

const UserRouter = Router()

UserRouter.post("/register", register)
UserRouter.post("/login", login)
UserRouter.post("/refresh", refresh)
UserRouter.post("/logout", authMiddleware, logout)

module.exports = UserRouter
