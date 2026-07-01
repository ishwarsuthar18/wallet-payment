import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema=new mongoose.Schema({
    email:{
      type:String,
      required:[true,"EMAIL IS REQUIRED"],
      unique:[true,"EMAIL ALLREADY USED "],
      trim:true,
      lowercase:true,
      // for checking is email true or false
     // match:[]
     match: [// its called regex
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      "PLEASE ENTER THE VALID EMAIL ADDRESS"
    ]

    },
    password:{
        type:String,
        required:[true,"PASSWORD IS REQUIRED FOR CREATING AN ACCOUNT"],
        select:false //  jab tak nahi dikkhana jab tk bola nahi jaye 
    },
    name:{
        type:String,
        required:[true,"name is required for creating an account"]
    }
},{timestamps:true})

// ek hash krna wala function bna dete hai jo ki password ko hash karega

userSchema.pre("save",async function (next){
   if(!this.isModified("password")){
    return next();
   }
   const hash=await bcrypt.hash(this.password,10)
   this.password=hash
   return next();
})

// next  userschema me ek method dal dete hai jo kya krega ki compare krega kisko password ko 
// to kro isko start 
userSchema.method.isPasswordCorrect= async function(password){
    //this has access to password already saved in database
     return await bcrypt.compare(password,this.password) 
}

// iske bad kya kre 
//refesh access token abhi nahi krte hai 

// abhi sirf return kr dete hai 


export default User=mongoose.model("User",userSchema)
