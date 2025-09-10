const mongoose = require("mongoose")

const CommentSchema = new mongoose.Schema({
    text: { type: String, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book" }
}, { timestamps: true })

module.exports = mongoose.model("Comment", CommentSchema)
