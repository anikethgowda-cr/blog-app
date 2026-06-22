import slugify from  "slugify"
const slugContent=(req,res,next)=>{
    const {slug}=req.body
    try{
        const slugContent = slugify(slug,{lower:true,strict:true}); 
        req.body.slug=slugContent  
        next()   
    }catch(err){
        console.log(err)
        res.status(500).json({error:"Something went wrong at slugify content"})
    }
}
export default slugContent



