import Comment from "../models/commentSchema.js"
import Post from "../models/postSchema.js"


export const getComments=async(req,res)=>{
    const {id}=req.params
    try{
        const comment =await Comment.find({post:id})
        if(comment.length==0){
            res.status(404).json({message:"No Comments"})
        }
        res.status(200).json({comments:comment})
    } catch(err){
        console.log(err);
        res.status(500).json({error:"Something went wrong"})
    }
}
export const addComment = async (req, res) => {
    try {
        const { body, parentComment } = req.body;
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({error: "Post not found"});
        }
        if (parentComment) {
            const parent = await Comment.findById(parentComment);
            if (!parent) {
                return res.status(404).json({error: "Parent comment not found" });
            }
        }
        const comment = await Comment.create({
            body,
            author: req.userId,
            post: post._id,
            parentComment: parentComment || null
        });
        res.status(201).json({comment,status:"sucess"});
    } catch (err) {
        console.log(err);
        res.status(500).json({error: err.message});
    }
}

export const deleteComment=async(req,res)=>{
    const {id}=req.params
    try{
        const comment = await Comment.findByIdAndDelete(id)
        res.status(200).json({comment})
    } catch(err){
        console.log(err);
        res.status(500).json({error:err.message})
    }
}

export const hideComment=async(req,res)=>{
    const {id}=req.params
    try{
        const comment = await Comment.findOne({_id:id})
        comment.isHidden=true
        await comment.save()
        res.status(200).json({comment})
    } catch(err){
        console.log(err);
        res.status(500).json({error:err.message})
    }
}

export const flagComment = async (req, res) => {
    const { id } = req.params;
    try {
        const comment = await Comment.findById(id);
        if (!comment) {
            return res.status(404).json({ error: "Comment not found" });
        }
        if (comment.flaggedBy.includes(req.userId)) {
            // Remove flag
            comment.flaggedBy = comment.flaggedBy.filter(
                userId => userId.toString() !== req.userId.toString()
            );
        } else {
            // Add flag
            comment.flaggedBy.push(req.userId);
        }
        await comment.save();
        res.status(200).json({ comment });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
};
