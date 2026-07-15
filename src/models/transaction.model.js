import mongoose from 'mongoose';
import { Account } from './account.model.js';

const transactionschema= new mongoose.Schema({
    fromAccount:{
        type:mongoose.Schema.Types.ObjectId,
        ref:Account,
        required:[true,"Transaction must be associated with a from account"],
        index:true
    },
    toAccount:{
        type:mongoose.Schema.Types.ObjectId,
        ref:Account,
        required:[true,"Transaction must be associated with a to account"],
        index:true
    },
    status:{
        type:String,
        enum:{
            values:["PENDING","COMPLETED","FAILED","REVERSED"],
            message:"status can be either pending ,completed ,failed or reversed",

        },
        default:"PENDING",
    },
    ammout:{
        type:Number,
        required:[true," Ammount is required for creating a transaction"],
        min:[1,"min of 1 is required garib "],

    },
    // id of transection -> unique ,keep record of transaction
    idempotencykey:{
        type:String,
        required:[true,"idempotency key is required for creating a transaction "],
        index:true,
        unique:true
    }
},{timestamps:true})

export const transactionmodel=mongoose.model("transactionmodel",transactionschema)