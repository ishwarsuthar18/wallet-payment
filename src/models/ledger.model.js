import mongoose from 'mongoose';

const ledgerschema=new mongoose.Schema({
    account:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[true,"ledgger must be associated with an account"],
        index:true,
        immutable:true// no changeable 
    },
    ammount:{
        type:Number,
        required:[true,"need ammount for creating a ledger entry "],
        immutable:true,//change nahi hoga
    },
    transaction:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"transaction",
        required:[true,"ledger must be associated with a transaction"],
        index:true,
        immutable:true,//change nahi hoga
    },
    type:{
        type:String,
        enum:{
            values:["DEBIT","CREDIT"],
            message:"type can be either debit or credit"
        },
        required:[true,"ledger type is required "],
        immutable:true,//change nahi hoga
    }
},{timestamps:true})

const preventledgermodification=()=>{
    throw new Error("ledger entries cannot be changed")
}
// ye isiliye hai ki koi in function ko call krke kuch change nhi kr skta
ledgerschema.pre('findOneAndUpdate',preventledgermodification)
ledgerschema.pre('updateOne',preventledgermodification)
ledgerschema.pre('deleteOne',preventledgermodification)
ledgerschema.pre('remove',preventledgermodification)
ledgerschema.pre('deleteMany',preventledgermodification)
ledgerschema.pre('updateMany',preventledgermodification)
ledgerschema.pre('findOneAndDelete',preventledgermodification)
ledgerschema.pre('findOneAndReplace',preventledgermodification)

// or bhi kuch operation hai lekin abhi itne hi likhe hai 

export const ledgermodel=mongoose.model("ledgermodel",ledgerschema);