import mongoose from "mongoose"

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    content: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum:["draft","pending","published","rejected"],
        default:"draft"
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"Category",
    },
    tags: {
        type: [String],
        default: []
    },
    coverImage: {
        type: String,
        default:""
    },
    
    views: {
        type: Number,
        default: 0
    },
   likes: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: "User",
        default: []
    },
    rejectedReason:{
        type:String,
        default:""
    },
    flag:{
        type:Boolean,
        default:false
    }
}, { timestamps: true })

const Post = mongoose.model("Post", postSchema)

export default Post
