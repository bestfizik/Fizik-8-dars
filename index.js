const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db.config")
const authorRouter = require("./router/author.routes")
const bookRouter = require("./router/book.routes")
const userRouter = require("./router/users.routes")
const commentRouter = require("./router/comment.routes")

require("dotenv").config()

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

connectDB()

// router
app.use(authorRouter)
app.use(bookRouter)
app.use(userRouter)
app.use(commentRouter)

app.listen(PORT, () => console.log(`Server is running at : ${PORT}`))
