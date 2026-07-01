// in this file we will create a connection to the database and export it for use in other files


import mongoose from 'mongoose';
import { connect } from 'node:http2';
// async await lgana boht jaruri hai 
const connectDB=async()=>{
    try{
         console.log("connecting to mongoDB....")
         mongoose.connect(process.env.MONGODB_URI, { dbName: process.env.DB_NAME })
         console.log("MONGODB CONNECTED SUCCESSFULLY")
    }catch(err){
          console.log("ERROR CONNECTIONG TO MONGODB!!!")
          process.exit(1)// exit kr dete hai kyuki agar nahhi kiya to faltu me resources krab honge 

    }
   
}

export default connectDB;

