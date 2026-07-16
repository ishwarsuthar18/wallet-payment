import mongoose from 'mongoose';

const tokenblacklistschema=new mongoose.Schema({
    token:{
        type:String,
        required:[true,"Token is required for blacklist "],
        unique:[true,"Token is already blacklisted"],
    }
},{timestamps:true})

tokenblacklistschema.index({createdAt:1},{
    expireAfterSeconds:60*80*24*3,
})

export const tokenblacklistmodel=mongoose.model('tokenblacklistmodel',tokenblacklistschema)
