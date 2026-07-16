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


const getuseraccountscontroller=asyncHandler(async(req,res)=>{
     const accounts=await accountModel.find(
          {user:req.user._id}
     );
     res.status(200).json(
          new ApiResponse(200,accounts,"accounts fatch successfully ")
     )
})

const getaccountbalancecontroller=asyncHandler(async(req,res)=>{
     const {AccountID}=req.params;

     const account=await Account.findOne({
          _id:AccountID,
          user:req.user._id,
          })
     if(!account){
        //  return res.status(404).json()
        throw new Apierror(404,"accont not found")
     }

     const balance=await Account.getbalance();
     

     return res.status(200).json(
          new ApiResponse(200,{AccountID:Account._id,
                         balance:balance
          },"account data fetched successfully ")
     )
})



export{
     createAccountcontroller,
     getuseraccountscontroller,
     getaccountbalancecontroller
}