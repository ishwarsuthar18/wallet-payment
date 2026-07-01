import express from 'express';
import authrouter from './routes/auth.routes';

const app=express();

app.use("/api/v1/auth",authrouter)


export {app}