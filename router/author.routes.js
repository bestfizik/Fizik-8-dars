const { Router } = require("express")
const upload = require("../middleware/upload.middleware")
const adminChecker = require("../middleware/admin.middleware")
const {getAllAuthors,getOneAuthors,addAuthors,updateAuthors,deleteAuthors,searchAuthors} = require("../controller/author.ctr")

const authorRouter = Router()

authorRouter.get("/search", searchAuthors)
authorRouter.get("/get_all_authors", getAllAuthors)
authorRouter.get("/get_one_author/:full_name", getOneAuthors)
authorRouter.post("/add_author", adminChecker, upload.single("photo"), addAuthors)
authorRouter.put("/update_author/:id", adminChecker, upload.single("photo"), updateAuthors)
authorRouter.delete("/delete_authors/:id", adminChecker, deleteAuthors)

module.exports = authorRouter
