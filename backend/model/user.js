import mongoose from "mongoose";
// schema 
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
        
    }
 
},   {
timestamps:true,
    })
// model creation
const User=mongoose.model("user",userSchema);
// export
export default User;