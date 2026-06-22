import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
    
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["admin", "author", "moderator"],
        default: "author"
    },
    avatar: {
        type: String,
        default: ""
    },
    bio: {
        type: String,
        trim: true,
        default: ""
    },
    isBanned:{
        type:Boolean,
        Default:false
    }
}, { timestamps: true })

const User = mongoose.model("User", userSchema)

export default User
