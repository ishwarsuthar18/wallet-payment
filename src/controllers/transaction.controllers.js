import { Apierror } from "../utilis/Apierror";
import { asyncHandler } from "../utilis/asyncHandler";
import { Account } from "../models/account.model.js";
import { transactionmodel } from "../models/transaction.model.js"
import { ApiResponse } from "../utilis/Apiresponse";

/*steps of createtransaction
*create req and check
*check for idempotancy key 
*check account 
*check account status 
* baki steps kl dekhenge
*/

const createtransaction = asyncHandler(async (req, res) => {
    const { fromAccount, toAccount, ammount, idempotancykey } = req.body;

    if (!fromAccount || !toAccount || !ammount || !idempotancykey) {
        throw new Apierror(400, "fromaccount,toaccount,ammount is required ")
    }

    const fromuseraccount = await Account.findOne({
        _id: fromAccount,
    })

    const touseraccount = await Account.findOne({
        _id: fromAccount,
    })

    if (!fromuseraccount || !touseraccount) {
        throw new Apierror(400, "invalid fromAccount or ToAccount")
    }

    //validate idempotancy key 

    const istransactionalreadyexists = await transactionmodel.findOne({
        idempotancykey: idempotancykey
    })

    if (istransactionalreadyexists) {
        if (istransactionalreadyexists.status === "COMPLETED") {
            res.status(200)
                .json(
                    new ApiResponse(200, istransactionalreadyexists, "tansaction already processed")
                )
        }
        if (istransactionalreadyexists.status === "FAILED") {
            throw new Apierror(500, "transaction attempt failed")
        }
        if (istransactionalreadyexists.status === "PENDING") {
            res.status(200)
                .json(
                    new ApiResponse(200, "transaction is pending")
                )
        }
        if (istransactionalreadyexists.status === "REVERSED") {
            throw new Apierror(500, "transaction reversed ,please try again after some time ")
        }
    }

    if(fromuserAccount.status!=="ACTIVE"||touseraccount.status!=="ACTIVE"){
        throw new Apierror(400,"both from_account and to_account should be active")
    }

    // step-4 kya ? derive sender balance from ledger??
    //ye to account me predefine hi krna pdega


    const balance =await fromuseraccount.getbalance();

    if(balance<ammount){
        throw new Apierror(400,`insufficiant balance ,current balance is ${balance}`)
    }
})
