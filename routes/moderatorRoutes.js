import express from "express"
import authenticateUser from "../middleware/authentication.js"
import authorizeRoles from "../middleware/roleMiddleware.js"
import slugContent from "../middleware/slugify.js"
import {getPendingPost,postApproval,postReject,flagPost} from "../controllers/post-cltr.js"
const moderatorRouter = express.Router()


moderatorRouter.get("/moderation/pending",authenticateUser,authorizeRoles("moderator","admin"),getPendingPost)
moderatorRouter.patch("/moderation/:id/approve",authenticateUser,authorizeRoles("moderator","admin"),postApproval)
moderatorRouter.patch("/moderation/:id/reject",authenticateUser,authorizeRoles("moderator","admin"),postReject)
moderatorRouter.patch("/moderation/:id/flag",authenticateUser,authorizeRoles("moderator","admin"),flagPost)
export default moderatorRouter