import {Account} from "../models/account.model.js"
import { asyncHandler } from "../utilis/asyncHandler.js"
import { Apierror } from "../utilis/Apierror.js";
import { ApiResponse } from "../utilis/Apiresponse.js";


const createAccountcontroller=asyncHandler(async (req,res)=>{

const user=req.user();

const Account=await Account.create({
  user:user._id,
})

res.status(201).json(
     new ApiResponse(200,account,"ACCOUNT CREATED SUCCESSFULLY ")
)





})
export{
     createAccountcontroller,
}