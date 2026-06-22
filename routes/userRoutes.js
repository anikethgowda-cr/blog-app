import express from "express"
import { userLogin, userRegister ,profile, updateUserDetails,} from "../controllers/user-cltr.js"
import authenticateUser from "../middleware/authentication.js";

const userRouter=express.Router()

userRouter.post("/register", userRegister);
userRouter.post("/login", userLogin);
userRouter.get("/me",authenticateUser,profile)
userRouter.put("/me",authenticateUser,updateUserDetails)

export default userRouter