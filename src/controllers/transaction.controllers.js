import { Apierror } from "../utilis/Apierror";
import { asyncHandler } from "../utilis/asyncHandler";
import { Account } from "../models/account.model.js";

/*steps of createtransaction
*create req and check
*check for idempotancy key 
*check account 
*check account status 
* baki steps kl dekhenge
*/

const createtransaction=asyncHandler(async(req,res)=>{
   const {fromAccount,toAccount,ammount,idempotancykey}=req.body;
    
   if(!fromAccount||!toAccount||!ammount||!idempotancykey){
    throw new Apierror(400,"fromaccount,toaccount,ammount is required ")
   }

   const fromuseraccount=await Account.findOne({
    _id:fromAccount,
   })

    const touseraccount=await Account.findOne({
    _id:fromAccount,
   })

   if(!fromuseraccount||!touseraccount){
    throw new Apierror(400,"invalid fromAccount or ToAccount")
   }

   //validate idempotancy key 

})
