import User from "../model/user.js"
import bcrypt from "bcryptjs"

// signup function
export const UserSignup=async (req,res) => {
        console.log("Signup API called");
    try{
// destructuring 
const {name,email,password}=req.body;
// if user exists
const Userexists=await User.findOne({email})

if(Userexists){
 return   res.status(400).json({message:"user exists already"});
}
// pass hashing
const hashedpassword=await bcrypt.hash(password,10);

// user creation
await User.create({
    name,
    email,
    password:hashedpassword
});
// user created
res.status(201).json({
    message: "user successfully created"
});
    }
 catch (error) {
    console.log("SIGNUP ERROR:", error);

    return res.status(500).json({
        message: "Server issue",
        error: error.message
    });
}
}