const Comment = require("../schema/comment.schema")
const Book = require("../schema/book.schema")

const addComment = async (req, res) => {
    try {
        const { text } = req.body
        const bookId = req.params.id

        const book = await Book.findById(bookId)
        if (!book) return res.status(404).json({ message: "Book not found" })

        const comment = await Comment.create({
            text,
            user: req.user.id,
            book: bookId
        })

        res.json({ message: "Comment added", comment })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

const getComments = async (req, res) => {
    try {
        const bookId = req.params.id
        const comments = await Comment.find({ book: bookId }).populate("user", "username")
        res.json(comments)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

module.exports = { addComment, getComments }
