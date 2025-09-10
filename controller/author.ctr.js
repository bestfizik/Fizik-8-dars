const AuthorSchema = require("../schema/author.schema")

// SEARCH
const searchAuthors = async (req, res) => {
    try {
        const search = req.query.name
        const searchingResult = await AuthorSchema.find({
            full_name: { $regex: search, $options: "i" }
        })
        res.status(200).json(searchingResult)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// GET ALL
const getAllAuthors = async (req, res) => {
    try {
        const authors = await AuthorSchema.find()
        res.status(200).json(authors)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// ADD
const addAuthors = async (req, res) => {
    try {
        const { full_name, date_of_birth, date_of_death, period, creativity, bio } = req.body
        const photo = req.file ? `/uploads/${req.file.filename}` : null

        const newAuthor = await AuthorSchema.create({
            full_name,
            date_of_birth,
            date_of_death,
            period,
            creativity,
            bio,
            photo
        })

        res.status(201).json({
            message: "Added new author",
            authorId: newAuthor._id
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// GET ONE
const getOneAuthors = async (req, res) => {
    try {
        const { full_name } = req.params
        const foundedAuthor = await AuthorSchema.findByFullName(full_name)

        if (!foundedAuthor || foundedAuthor.length === 0) {
            return res.status(404).json({ message: "Author not found" })
        }

        res.status(200).json(foundedAuthor)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// UPDATE
const updateAuthors = async (req, res) => {
    try {
        const { id } = req.params
        const { full_name, date_of_birth, date_of_death, period, creativity, bio } = req.body
        const photo = req.file ? `/uploads/${req.file.filename}` : null

        const updatedAuthor = await AuthorSchema.findByIdAndUpdate(
            id,
            { full_name, date_of_birth, date_of_death, period, creativity, bio, photo },
            { new: true }
        )

        if (!updatedAuthor) {
            return res.status(404).json({ message: "Author not found" })
        }

        res.status(200).json({
            message: "Author updated",
            updatedAuthor
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// DELETE
const deleteAuthors = async (req, res) => {
    try {
        const { id } = req.params
        const deletedAuthor = await AuthorSchema.findByIdAndDelete(id)

        if (!deletedAuthor) {
            return res.status(404).json({ message: "Author not found" })
        }

        res.status(200).json({
            message: "Author deleted",
            deletedAuthor
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = {
    searchAuthors,
    getAllAuthors,
    getOneAuthors,
    addAuthors,
    updateAuthors,
    deleteAuthors
}
