const BookSchema = require("../schema/book.schema")

// SEARCH
const searchBooks = async (req, res) => {
    try {
        const search = req.query.name
        const searchingResult = await BookSchema.find({
            title: { $regex: search, $options: "i" }
        })
        res.status(200).json(searchingResult)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// GET ALL
const getAllBooks = async (req, res) => {
    try {
        const books = await BookSchema.find()
            .populate("authorId", "-_id -createdAt -updatedAt")

        res.status(200).json(books)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// ADD
const addBook = async (req, res) => {
    try {
        const { title, period, pages, publishedYear, genre, publishedHome, desc, authorId } = req.body

        const newBook = await BookSchema.create({
            title,
            period,
            pages,
            publishedYear,
            genre,
            publishedHome,
            desc,
            authorId
        })

        res.status(201).json({
            message: "Added new book",
            bookId: newBook._id
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// GET ONE
const getOneBook = async (req, res) => {
    try {
        const { id } = req.params
        const foundedBook = await BookSchema.findById(id).populate("authorId")

        if (!foundedBook) {
            return res.status(404).json({ message: "Book not found" })
        }

        res.status(200).json(foundedBook)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// UPDATE
const updateBook = async (req, res) => {
    try {
        const { id } = req.params
        const { title, period, pages, publishedYear, genre, publishedHome, desc, authorId } = req.body

        const updatedBook = await BookSchema.findByIdAndUpdate(
            id,
            { title, period, pages, publishedYear, genre, publishedHome, desc, authorId },
            { new: true }
        )

        if (!updatedBook) {
            return res.status(404).json({ message: "Book not found" })
        }

        res.status(200).json({
            message: "Book updated",
            updatedBook
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// DELETE
const deleteBook = async (req, res) => {
    try {
        const { id } = req.params
        const deletedBook = await BookSchema.findByIdAndDelete(id)

        if (!deletedBook) {
            return res.status(404).json({ message: "Book not found" })
        }

        res.status(200).json({
            message: "Book deleted",
            deletedBook
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = {
    searchBooks,
    getAllBooks,
    getOneBook,
    addBook,
    updateBook,
    deleteBook
}
