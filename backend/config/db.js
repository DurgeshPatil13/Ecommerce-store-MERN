import mongoose from "mongoose";

export const connectdb=async()=> {
    try{
 await mongoose.connect(process.env.MONGO_URL)
console.log("database connected");
    }
    catch(err){
console.log(err.message);
    }
}