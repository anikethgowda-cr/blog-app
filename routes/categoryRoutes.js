import express from "express"
import {listCategory,createCategory, updateCategory,deleteCategory} from "../controllers/category-cltr.js"
import authorizeRoles from "../middleware/roleMiddleware.js"
import authenticateUser from "../middleware/authentication.js";
import  slugContent from "../middleware/slugify.js"

const categoriesRouter=express.Router()

categoriesRouter.get("/categories",listCategory)
categoriesRouter.post("/categories",authenticateUser,authorizeRoles("admin"), slugContent,createCategory)
categoriesRouter.put("/categories/:id",authenticateUser,authorizeRoles("admin"), slugContent,updateCategory)
categoriesRouter.delete("/categories/:id",authenticateUser,authorizeRoles("admin"),deleteCategory)
export default categoriesRouter