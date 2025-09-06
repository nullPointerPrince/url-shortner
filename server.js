import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDb from './config/connectDb';
import urlRoute from './routes/urlRoute.js';

dotenv.config();
const app=express();
const PORT=process.env.PORT || 5000;
connectDb();
app.use('/',urlRoute);
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});