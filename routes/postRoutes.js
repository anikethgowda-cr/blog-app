import express from "express"
import authenticateUser from "../middleware/authentication.js"
import authorizeRoles from "../middleware/roleMiddleware.js"
import slugContent from "../middleware/slugify.js"
import { createPost,listPost,postBySlug,updatePost,deletePost, getPostByUserId,submitPostForReview,postSearch} from "../controllers/post-cltr.js"
const postRouter = express.Router()

postRouter.get("/posts",postSearch)
postRouter.post("/posts", authenticateUser, authorizeRoles("admin", "author"), slugContent, createPost)
postRouter.get("/posts", authenticateUser,listPost)
postRouter.get("/posts/my",authenticateUser, authorizeRoles("admin", "author"), getPostByUserId)
postRouter.get("/posts/:slug", authenticateUser,postBySlug)
postRouter.put("/posts/:id",authenticateUser, authorizeRoles("admin", "author"),updatePost)
postRouter.delete("/posts/:id",authenticateUser, authorizeRoles("admin", "author"),deletePost)
postRouter.patch("/posts/:id/submit",authenticateUser,authorizeRoles("author", "admin"),submitPostForReview);


export default postRouter