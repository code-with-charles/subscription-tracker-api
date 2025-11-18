import User from "../database/models/user.model.js";
export const getUsers=async (req,res,next)=>{
   try {
       const users=await User.find().select('-password');
       res.status(200).json({success:true,messsage:"users found successfully",data:{
           users:users
           }});

   }catch (err){
       next(err);
   }
}



export const getUserById=async (req,res,next)=>{
    try {
        const user=await User.findById(req.params.id).select("-password");
        if(!user){
            const error=Error("User not found");
            error.status = 404;
            throw error;

        }
        res.status(200).json({
            success:true,
            message:"User successfully found",
            data:{
                user:user,


            }
        })
    }
    catch(err){
        next(err);
    }
}