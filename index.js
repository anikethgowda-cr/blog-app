import express from "express"
import userRouter from "./routes/userRoutes.js"
import categoriesRouter from "./routes/categoryRoutes.js"
import postRouter from "./routes/postRoutes.js"
import moderatorRouter from "./routes/moderatorRoutes.js"
import commentRouter from "./routes/commentsRoutes.js"
import adminRouter from "./routes/adminRoutes.js"
import dotenv from "dotenv"
import morgan from "morgan"
import { fileURLToPath } from 'url';
import fs from "fs"
import path from "path"
dotenv.config()
import configureDb from "./config/db.js";
configureDb()
const port =3050
const app=express()
app.use(express.json())


// Recreate __filename and __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
let accessLogStream = fs.createWriteStream(path.join(__dirname, 'access.log'), { flags: 'a' })

// setup the logger
app.use(morgan('combined', { stream: accessLogStream }));
app.use("/api/auth", userRouter)
app.use("/api", categoriesRouter)
app.use("/api",postRouter)
app.use("/api",moderatorRouter)
app.use("/api",commentRouter)
app.use("/api",adminRouter)

app.listen(port,()=>{
    console.log("Server Is Running On Port "+port);
})