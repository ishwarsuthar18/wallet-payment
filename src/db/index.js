// in this file we will create a connection to the database and export it for use in other files
import { setServers } from "node:dns/promises";

setServers(["1.1.1.1", "8.8.8.8"]);

import mongoose from 'mongoose';
//import { connect } from 'node:http2';
// async await lgana boht jaruri hai 
const connectDB=async()=>{
    try{
        const str=process.env.MONGODB_URI
         console.log("connecting to mongoDB....")
         await mongoose.connect(str)
         
         console.log("MONGODB CONNECTED SUCCESSFULLY")
    }catch(err){
          console.log("ERROR CONNECTIONG TO MONGODB!!!")
          console.log(err)
          process.exit(1)// exit kr dete hai kyuki agar nahhi kiya to faltu me resources krab honge 

    }
   
}

export default connectDB;

