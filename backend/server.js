import express from  'express';
import  Dotenv  from "dotenv";
// import connectdb from './config/db.js'
Dotenv.config();
const PORT=process.env.PORT||8000;
const app=express();

app.get("/",(req,res)=>{
    res.send("started")
})
app.listen(PORT,()=>{
    console.log("server started");
})
// connectdb();