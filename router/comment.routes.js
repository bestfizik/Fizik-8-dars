const express = require("express")
const authMiddleware = require("../middleware/auth.middleware")
const { addComment, getComments } = require("../controller/comment.ctr")

const router = express.Router()

router.post("/books/:id/comments", authMiddleware, addComment)
router.get("/books/:id/comments", getComments)

module.exports = router
