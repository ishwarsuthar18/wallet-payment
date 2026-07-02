import express from 'express';
import authrouter from './routes/auth.routes';
import cors from 'cors';

const app=express();

// cors use hota hoi frotend or backend ko connect krne ke liye 
app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true,
}))
// express.json ki vjh se hi data ko read kiya jayega 

app.use(express.json({
    //limit:16KB,
}))

app.use("/api/v1/auth",authrouter)


export {app}