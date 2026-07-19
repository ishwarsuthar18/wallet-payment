import {app} from './src/app.js';
//import dotenv from '.env';// y glt hia 
import dotenv from 'dotenv';
import connectDB from './src/db/index.js';

//as dot env ko sbse phle config krwate hai to usko sbse phle config krwa dete hai 
dotenv.config({
     path: "./.env"
})
console.log(process.env.MONGODB_URI)

connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000,()=>{
   // console.log(`server is running on port ${process.env.PORT}`);
   console.log(`SERVER IS RUNNING ON PORT  ${process.env.PORT || 8000}`);
   //console.log("hiii")
})
}).catch((err)=>{
   console.log("ERROR WHILE CONNECTIONG TO MONGODB ")
   console.log(err.stack)
}
)