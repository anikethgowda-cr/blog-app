import Post from "../models/postSchema.js"
import Category from "../models/categorySchema.js"
import { log } from "node:console";

export const createPost = async(req, res) => {
    const { title, slug, content, category,status, tags, coverImage } = req.body
    try {
        const foundCategory = await Category.findOne({ name: category });
        if (!foundCategory) {
            return res.status(404).json({
                error: "Category not found"
            });
        }
        const post = new Post({ title, slug, content, tags, coverImage, status, author: req.userId, category: foundCategory._id })
        await post.save()
        res.status(201).json({ data: post })
    } catch (err) {
        console.log(err)
        res.status(500).json({ error: "Something went wrong" })
    }
}

export const listPost=async(req,res)=>{
    try{
        const post = await Post.find()
        if(post.length==0){
           return res.status(404).json({message:"No Data Found"})
        }
        res.status(200).json({data:post})
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Something Went Wrong"})
    }
}

export const getPostByUserId=async(req,res)=>{
    const id = req.userId
    try{
        const posts=await Post.find({author:req.userId})
        res.status(200).json({data:posts})
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Something Went Wrong"})
    }
}

export const postBySlug=async (req,res)=>{
    const {slug}=req.params
    try{
        const post = await Post.findOne({slug})
        if(!post){
            return res.status(404).json({error:"No Data Found"})
        }
        res.status(200).json({post})
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Something went wrong"})
    }
}

export const updatePost=async(req,res)=>{
    const { title, slug, content, category,status, tags, coverImage } = req.body
    const {id}=req.params
    try{
        const foundCategory = await Category.findOne({
        name: category
        })
        if (!foundCategory) {
            return res.status(404).json({error: "Category not found"})
        }
        const post =await Post.findByIdAndUpdate(id,{title, slug, content, category:foundCategory._id ,status, tags, coverImage },{returnDocument:"after"})  
        if(!post) {
            return res.status(404).json({ error: "Post not found"})
        }
        res.status(200).json({data:post})
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Something went wrong"})
    }
}

export const deletePost=async(req,res)=>{
    const {id} = req.params
    try{
        const post =await Post.findByIdAndDelete(id)
        if(!post){
            return res.status(404).json({error:"POST NOT FOUND"})
        }
        res.status(200).json({Data:post})

    }catch(err){
        console.log(err);
        res.status(500).json({error:"Something went Wrong"})
    }
}

export const submitPostForReview = async (req, res) => {
    try {
        const post = await Post.findOne({ _id: req.params.id,author: req.userId   });
        if (!post) {
            return res.status(404).json({error: "Post not found"});
        }
        post.status = "pending";
        await post.save();
        res.status(200).json({success: true,message: "Post submitted for review",data: post });
    }catch(err){
        console.log(err);
        res.status(500).json({error: "Something went wrong"});
    }
}

export const toggleLikePost = async (req, res) => {
   try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({error: "Post not found"});
        }
        const userId = req.userId;
        const alreadyLiked = post.likes.includes(userId);
        if (alreadyLiked) {
            post.likes = post.likes.filter((id) => id.toString() !== userId.toString());
        } else {
            post.likes.push(userId);
        }
        await post.save();  
        res.status(200).json({success: true,liked: !alreadyLiked,likesCount: post.likes.length});
   }catch(err){
        console.log(err);
        res.status(500).json({error: "Something went wrong"});
   }
}



// moderation controller codesssssss----------------------------------
export const getPendingPost=async(req,res)=>{
    try{
        const posts=await Post.find({status:"pending"})
        if(posts.length==0){
            return res.status(404).json({message:"No Post Found in pending Status"})
        }
        res.status(200).json({data:posts})
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Somthing Went Wrong"})
    }
}

export const postApproval=async(req,res)=>{
    const {id}=req.params
    try{
        const post =await Post.findOne({_id:id})
        if(!post){
            return res.status(404).json({error:"No Data Found"})
        }
        if (post.status !== "pending") {
         return res.status(409).json({message: "Only pending posts can be published"});
        }
        post.status = "published";
        await post.save();
        res.status(200).json({message:"successfull",data:post})
    } catch(err){
        console.log(err);
        res.status(500).json({error:"Something Went Wrong"})
    }
}

export const postReject=async(req,res)=>{
    const {id}=req.params
    const {rejectedReason}=req.body
    try{
        const post =await Post.findOne({_id:id})
        if(!post){
            return res.status(404).json({error:"No Data Found"})
        }
        if (post.status !== "pending") {
         return res.status(409).json({message: "Only pending posts can be rejected"});
        }
        
        post.status="rejected"
        post.rejectedReason=rejectedReason
        await post.save()
        res.status(200).json({message:"successfull",data:post})
    } catch(err){
        console.log(err);
        res.status(500).json({error:"Something Went Wrong"})
    }
}

export const flagPost=async(req,res)=>{
    const {id}=req.params
    try{
        const post =await Post.findOne({_id:id})
        if(!post){
            return res.status(404).json({error:"No Data Found"})
        }
        post.flag=true
        await post.save()
        res.status(200).json({message:"flagged",data:post})
    } catch(err){
        console.log(err);
        res.status(500).json({error:"Something Went Wrong"})
    }
}


export const postSearch = async (req, res) => {
  try {
    const search = req.query.search || "";
    const sortBy = req.query.sortBy || "title";
    const order = req.query.order || "asc";
    let page = req.query.page || 1;
    let limit = req.query.limit || 10;

    const searchQuery = {
      title: {
        $regex: search,
        $options: "i",
      },
    };

    const sortQuery = {};
    sortQuery[sortBy] = order === "asc" ? 1 : -1;

    page = parseInt(page);
    limit = parseInt(limit);

    const posts = await Post.find(searchQuery)
      .sort(sortQuery)
      .skip((page - 1) * limit)
      .limit(limit);

    res.json(posts);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};