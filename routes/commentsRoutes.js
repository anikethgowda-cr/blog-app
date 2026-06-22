import express from "express"
import authenticateUser from "../middleware/authentication.js"
import authorizeRoles from "../middleware/roleMiddleware.js"
import slugContent from "../middleware/slugify.js"
import { getComments,addComment ,deleteComment,hideComment, flagComment} from "../controllers/comment-cltr.js"

const commentRouter=express.Router()

commentRouter.get("/posts/:id/comments",getComments)
commentRouter.post("/posts/:id/comments",authenticateUser,addComment)
commentRouter.delete("/comments/:id",authenticateUser,authorizeRoles("admin", "author", "moderator"),deleteComment)
commentRouter.patch("/comments/:id/hide",authenticateUser,authorizeRoles("admin","moderator"),hideComment)
commentRouter.patch("/comments/:id/flag",authenticateUser,flagComment)





export default commentRouter