import Category from "../models/categorySchema.js";

export const listCategory=async (req,res)=>{
 
    try{
        const categories=await Category.find()
        if(categories.length==0){
            return res.status(404).json({message:"No Categories Found"})
        }
        res.status(200).json({data:categories})
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Something went Wrong"})
    }
}


export const createCategory=async (req,res)=>{
    const {name,slug,description}=req.body
    try{
        const slugExists=await Category.findOne({slug})
        if(slugExists){
            return res.status(409).json({message:"Slug Value Must Be Changed"})
        }
        const category=new Category({name,slug,description,createdBy:req.userId})
        await category.save()
        res.status(200).json({date:category})
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Something went wrong"})
    }
}

export const updateCategory=async(req,res)=>{
    const {name,slug,description,isActive}=req.body
    const {id}= req.params
    try{
        const user= await Category.findByIdAndUpdate(id,{name,slug,description,isActive},{returnDocument:'after'})
        res.status(200).json({data:user})
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Something Went wrong"})
    }
}

export const deleteCategory=async(req,res)=>{
    const {id}=req.params
    try{
        const user=await Category.findByIdAndDelete(id)
        res.status(200).json({data:user})
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Something Went wrong"})
    }
}

