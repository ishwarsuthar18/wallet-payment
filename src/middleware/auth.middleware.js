import { User } from "../models/user.model.js";
import jwt from "jasonwebtoken"
;
import { Apierror } from "../utilis/Apierror.js";

const authmiddleware=async(req,res,next)=>{
    const token=req.cookies.token||req.headers.authorization?.split(" ")
    [ 1 ]

    if(!token){
        throw new Apierror(401,"unathorized access ,token is missing")
    }

    try{
        const decoded=jwt.verify(token,process.env.REFRESH_TOKEN_SECRET)
        
        const decodeduser=await User.findById(decoded._id)

        req.user=decodeduser;

        //isme kuch message return nahi krna hai 
        return next;


    }catch(err){
        throw new Apierror(401,`something wrong: ${err}`);
    }

}
export {
    authmiddleware,
}