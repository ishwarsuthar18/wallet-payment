// it is for controllers
import { asyncHandler } from "../utilis/asyncHandler.js";
import User from  "../models/user.model.js";
import {Apierror} from "../utilis/Apierror.js"


const registeruser= asyncHandler(async()=>{
     const[email,name,password]=req.body;
     if(!email||!name||!password){
        throw new Apierror(400,"PLEASE PROVIDE ALL VALUE")
     }
     const isexists=User.findOne({
        email:email,
     })
     if(isexists){
        throw new Apierror(400,"EMAIL ALLREADY USED")
     }
     const newuser=await  User.create({
        email,password,name
     })
     if(!newuser){
        new Apiresponse(400,"ERROR WHILE REGISTERING USER ")
     }

     return res.status(200).json(
        new Apiresponse(200,"USER REGISTRED SUCCEESSFULLY ")
     )

})

export{
    registeruser,
}