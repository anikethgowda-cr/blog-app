import { getUsers ,changeRole} from "../controllers/admin-cltr.js";
import authorizeRoles from "../middleware/roleMiddleware.js"
import authenticateUser from "../middleware/authentication.js";
import express from "express"

const adminRouter = express.Router()


adminRouter.get("/admin/users",authenticateUser,authorizeRoles("admin"),getUsers)
adminRouter.patch("/admin/users/:id/role",authorizeRoles("admin"),changeRole)

export default adminRouter