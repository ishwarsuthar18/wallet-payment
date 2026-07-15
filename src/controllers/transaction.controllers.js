import { Apierror } from "../utilis/Apierror.js";
import { asyncHandler } from "../utilis/asyncHandler.js";
import { Account } from "../models/account.model.js";
import { transactionmodel } from "../models/transaction.model.js"
import { ApiResponse } from "../utilis/Apiresponse.js";
import mongoose from "mongoose";
import { ledgermodel} from "../models/ledger.model.js";
import { sendtransectionemail } from "../services/email.services.js";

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
     

    //step5->>create transacion(pending)
    // isme session ka special rule hai session sbko ek treat krta hai 


    const session=await mongoose.startSession();
    session.startTransaction();

    const  transaction=await transactionmodel.create({
        fromAccount,
        toAccount,
        ammout,
        idempotencykey,
        status:"PENDING",
    },{session})
    
    const debitledgerentry=await ledgermodel.create({
        account:fromAccount,
        ammount:ammount,
        transaction:transaction._id,
        type:"DEBIT"//type ko model me define me kiya tha na vahi hai kuch nya nahi hai idhar its

    },{session})

    const creditledgerentry=await ledgermodel.create({
        account:toAccount,
        ammount:ammount,
        transaction:transaction._id,
        type:"CREDIT"//type ko model me define me kiya tha na vahi hai kuch nya nahi hai idhar its

    },{session})


    transaction.status="COMPLETED";
    await transaction.save({session})

    session.endSession()
    // 14 july
    await sendtransectionemail(req.user.email,req.user.name,ammount,toAccount);

    return res.status(200)
    .json(
        new ApiResponse(200,transaction,"Transaction completed ,successfully ")
    )

})


// inme sbou phle payment krne vaste bna leo ek function
const createintialfundstransaction=asyncHandler(async(req,res)=>{
    // to be continue................ thats it for today
    const {toaccount,ammount,idempotencykey}=req.body();
       if(!toAccount||!ammount||!idempotencykey){
        throw new Apierror(400,"toaccount,ammountand idempote")
       }
    const touseraccount=await Account.findone({
        _id:toaccount,
    })
    if(!touseraccount){
        throw new Apierror(400,"to user is required")
    }
    //from user is oporo system user hai 
    if(!fromuseraccount){
 throw new Apierror(400,"systemuser not found")
    }

    const session=await mongoose.startSession();
    session.startTransaction()

    const transaction =await transactionmodel.create({
        fromAccount:fromuserAccount._id,
        toaccount,
        ammount,
        idempotencykey,
        status:"PENDING",

    },{session})
    
     const debitledgerentry=await ledgermodel.create({
        account:fromuseraccount._id,
        ammount:ammount,
        transaction:transaction_id,
        type:"DEBIT"
     },{session})

     const creditledgerentry=await ledgermodel.create({
        account:toaccount,
        ammount:ammount,
        transaction:transaction_id,
        type:"CREDIT"
     },{session})
     transaction.status="COMPLETED";
     await transaction.save({session})
// o than kai hai 
     await session.commitTransaction()
     session.endSession()

     return res.status(200).json(
        new ApiResponse(201,transaction,"initial funds transaction completed successfully")
     )

})

export {
    createtransaction,
    createintialfundstransaction,
}


