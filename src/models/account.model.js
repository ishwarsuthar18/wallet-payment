import mongoose from 'mongooose';

const accoutschema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:user,
        reuired:[true,"ACCOUNT MUST ME ASSOCIATED WITH USER"],
        index:true,
    },
    status:{
        type:String,
        enum:{
            values:["ACTIVE","FROZEN","CLOSED"],
            message:"status can be either active ,frozen or closed",
            
        },
        default:"ACTIVE",
    },
    currency:{
        type:String, 
        required:[true,"Currency is required for creating an account"],
        default:"INR"
    }
},{timestamps:true});

accoutschema.index({user:1,status:1})

export const Account=mongoose.model("Account",accountschema);