import User from "../models/userSchema.js"
import bcryptjs from "bcryptjs"
import jwt from "jsonwebtoken"


export const userRegister=async (req,res)=>{
    const {username,email,password}=req.body
    try{
        let existedUser= await User.findOne({email})
        if(existedUser){
            return res.status(409).json({error:"user already exists"})
        }        
        let saltValue=await bcryptjs.genSalt(10)
        let hashPassword=await bcryptjs.hash(password,saltValue)
        const user= new User({username,email,password:hashPassword})
        const countUsers = await User.countDocuments()
        if (countUsers == 0) {
            user.role = "admin"
        } else{
            user.role="author"
        }
        await user.save()
        res.status(200).json({data:user,Message:"Sucessfully register"})
    } catch(err){
        console.log(err)
        res.status(500).json({error:"Something went wrong"})
    }
}
export const userLogin= async (req,res)=>{
    const {email,password}=req.body
    try{
        const user=await User.findOne({email})
        if(!user){
            return res.status(404).json({error:"user not found"})
        }
        const isVerified= await bcryptjs.compare(password,user.password)
        if(!isVerified){
            return res.status(401).json({error:"invalid credentials"})
        }
        const tokenData={userId:user._id,userName:user.username,role:user.role}
        const token=jwt.sign(tokenData,process.env.JWT_SECRET,{expiresIn:"7d"})
        res.status(200).json({data:token,message:{status:"sucess"}})
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Somthing went wrong"})
    }
}

export const profile= async(req,res)=>{
    let userId = req.userId
   try{
        const userDetails= await User.findById(userId)
        if(!userDetails){
            return res.status(404).json({error:"user not found"})
        }
        res.status(200).json({Data:userDetails})
   }catch(err){
        console.log(err)
        res.status(500).json({error:"something went wrong"})
   }
}

export const updateUserDetails=async(req,res)=>{
    let userId = req.userId
    const {username,email,role,avatar,bio}=req.body
    try{
        const updatedUser=await User.findByIdAndUpdate(userId,{username,email,role,avatar,bio},{returnDocument: 'after'})
        if(!updatedUser){
            return res.status(404).json({error:"user not found"})
        }
        res.status(200).json({data:{user:updatedUser,message:"updated sucessfully"}})
    }catch(err){
        console.log(err)
        res.status(500).json({error:"Something went wrong"})
    }
}