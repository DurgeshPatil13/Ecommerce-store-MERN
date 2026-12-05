import { useState } from "react";
import api from "../api/axios";

// state for form data
export default function Signup() {
const [formData, setFormData] = useState({
    name:"",
    email:"",
    passsword:""
});

// for errors
const [msg,setMsg]=useState("");


// to handle form data change
const handleChange=(e)=>{
setFormData({
    ...formData,
    [e.target.name]:e.target.value
})
}

// on form submit
const handleSubmit=async (e)=>{
e.preventDefault();
try{
const response=await api.post("/auth/signup",formData);
setMsg(response.data.message);
}
catch(err){
setMsg(err.response?.data?.message || "An error occurred. Please try again.");
}

}

return(
<div className="flex justify-center items-center min-h-screen bg-gray-100">
<div className="bg-white p-8 rounded shadow-md w-full max-w-sm">
<h2 className="text-2xl font-bold mb-6 text-center">
    Create Account
</h2>
{/* error message */}
{msg && (
    <div className="text-red-500 text-sm font-medium text-center mb-4">{msg}</div>)}
{/* form */}
<form onSubmit={handleSubmit} className="space-y-4">
<input 
name="name"
placeholder="enter your name"
value={formData.name}
onChange={handleChange}
required
className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
<input 
email="email"
placeholder="enter your email"

required
onChange={handleChange}
className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
<input 
passsword="passsword"


placeholder="enter your password"
required
onChange={handleChange}
className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
<button type="submit" className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors duration-300">
    Sign Up
</button>
</form>
    </div>
</div>
);


}