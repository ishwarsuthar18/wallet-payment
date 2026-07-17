// it is for controllers
import { asyncHandler } from "../utilis/asyncHandler.js";
import {User} from  "../models/user.model.js";
import {Apierror} from "../utilis/Apierror.js"
import {ApiResponse} from "../utilis/Apiresponse.js"
import {sendregistrationemail} from "../services/email.services.js"
import { tokenblacklistmodel } from "../models/blacklist.model.js";


// helper function hai to asynchandler nahi lgana hai 
const generateAccessRefreshToken=async(userid)=>{
   try{
    const founduser =await user.findById(userID);
    const accessToken=founduser.generateAccessToken();
    const refreshToken=founduser.generateRefreshToken();
    founduser.refreshToken=refreshToken
    await founduser.save({ValidateBeforeSave:false})//check nahi krega sidha save kr lega 
    return {accessToken,refreshToken}

  }catch(error){
    throw new Apierror(500,"SOMETHING WENT WRONG WHILE GENERATING REFRESH AND ACCESS TOKENS")
}}//done



const registeruser= asyncHandler(async(req,res)=>{
   console.log("req.body",req.body)
     const{email,name,password}=req.body;
     if(!email||!name||!password){
        throw new Apierror(400,"PLEASE PROVIDE ALL VALUE")
     }//await lagana boht jaruri hai 
     const isexists= await User.findOne({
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
     
     await sendregistrationemail(newuser.name,newuser.email)
     return res.status(200).json(
        new ApiResponse(200,"USER REGISTRED SUCCEESSFULLY ")
     )
     

})//done



const loginuser= asyncHandler(async()=>{
   // login only by the email not name dont want name 
   const {email,password}=req.body
   if(!email||!password){
      //console.log("PLEASE ENTER EMAIL AND PASSWORD")
      throw new Apierror(300,"PLEASE ENTER EMAIL AND PASSWORD")
   }
   const newuser= await User.findOne({
      email:email
   })

   if(!newuser){
      console.log("NO USER WITH THIS EMAIL")
   }

   const ispasswordcorrect=await newuser.ispasswordcorrect(password);

   if(!ispasswordcorrect){
      throw new Apierror(400,"PLEASE ENTER WALID PASSWORD ")
   }
   
   // ok authentication done ab start krte hai ek nya kam  , access refreshtoken bnane hai 
   const {AccessToken,RefreshToken}=await generateAccessRefreshToken(newuser.id)
   // ab user ko direct bhj skte hai password ko select nhi kiya hua hai 
   const options={
      httpOnly:true,
      secure:true
   }
   
   res.status(200)
   .Cookie("AccessToken",AccessToken,options)
   .Cookie("RefreshToken",RefreshToken,options)
   .json(
      new ApiResponse(200,{user:newuser},"USER LOGGED IN SUCCESSFULLY")
   )

})//done



const logoutuser=asyncHandler(async()=>{
    const token=req.Cookies.token||req.headers.authorization?.split(" ")[ 1 ] 

    if(!token){
      return res.status(200).json(
         new Apiresponse(200,"user logged out already")
      )
    }
    res.cookie("token","");

    await tokenblacklistmodel.create({
      token:token
    })
    res.status(200).json(
      new Apiresponse(200,"user logged out succesfully")
    )

})



//const 

export{
    registeruser,
    loginuser,
    logoutuser,
}