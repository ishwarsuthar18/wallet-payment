import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { Apierror } from "../utilis/Apierror.js";
import { tokenblacklistmodel } from "../models/blacklist.model.js";
import { ApiResponse } from "../utilis/Apiresponse.js";

const authmiddleware=async(req,res,next)=>{
    const token=req.cookies.token||req.headers.authorization?.split(" ")
    [ 1 ]

    if(!token){
        throw new Apierror(401,"unathorized access ,token is missing")
    }

    const isblacklsited=await tokenblacklistmodel.findOne({
        token
    })

    if(isblacklsited){
        throw new Apierror(401,"unauthorised access,token is invalid")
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


// ok just for testing


const authsystemusermiddleware=async(req,res,next)=>{
  const token=req.cookies.token||req.headers.authorization?.split(" ")
    [ 1 ]

    if(!token){
        throw new Apierror(401,"unathorized access ,token is missing")
    }

    try{// inme refresh token ri jgh jwt secret use  kro ho but iyo kyo ? hno btao 
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        
        const decodeduser=await User.findById(decoded._id).select("+systemuser")

        //req.user=decodeduser;

        if(!decodeduser.systemuser){
            throw new Apierror(403,"forbidden access,not a system user ")
        }

        req.user=decodeduser

        //isme kuch message return nahi krna hai 
        return next();


    }catch(err){
        throw new Apierror(401,`something wrong: ${err}`);
    }
}

export {
    authmiddleware,
    authsystemusermiddleware,
}