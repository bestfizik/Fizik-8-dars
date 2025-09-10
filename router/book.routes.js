const { Router } = require("express")
const adminChecker = require("../middleware/admin.middleware")
const {getAllBooks,getOneBook,addBook,updateBook,deleteBook,searchBooks} = require("../controller/book.ctr")

const bookRouter = Router()

bookRouter.get("/search", searchBooks)
bookRouter.get("/get_all_books", getAllBooks)
bookRouter.get("/get_one_book/:id", getOneBook)
bookRouter.post("/add_book", adminChecker, addBook)
bookRouter.put("/update_book/:id", adminChecker, updateBook)
bookRouter.delete("/delete_books/:id", adminChecker, deleteBook)

module.exports = bookRouter
