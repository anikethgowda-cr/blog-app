import User from "../models/userSchema.js"

export const getUsers= async(req,res)=>{
    try{
        const user=await User.find().select("username email role")
        if(user.length==0){
           return  res.status(404).json({message:"No User's Found"})
        }
        res.status(200).json(user)
    } catch(err){
        console.log(err);
        res.status(500).json({error:"Something went wrong"})
    }
}


export const changeRole=async(req,res)=>{
    const {role}= req.body
    const {id}= req.params
    try{
        const user=await User.findOne({_id:id})
        if(!user){
            return res.status(404).json({message:'No User FOund'})
        }
        user.role=role
        await user.save()
        res.status(200).json(user)
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Something went wrong"})
    }
}