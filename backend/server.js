import express from  'express';
import  Dotenv  from "dotenv";
import  {router} from "./routes/authroutes.js"
import {connectdb} from './config/db.js'
import cors from 'cors'
// for dotenv
Dotenv.config();

const PORT=process.env.PORT||8000;
const app=express();
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));

// for json data 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes use
app.use("/api/auth",router);


app.listen(PORT,()=>{
    console.log("server started");
})

// database connection
 connectdb();