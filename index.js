const express=require('express');
const mongoose=require('mongoose');
require('dotenv').config();
let app=express()
app.use(express.json())
let userSchema= mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        minlength:[3,"Atleast 3 characters needed In Name"]
    },
    age:{
        type:Number,
        required:[true,"Age is required"],
        min:[16,"Age should be atleast 16"]
    },
    email:{
        type:String,
        unique:[true,"Email Already registered"],
        required:[true,"Email is required"]
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minlength:[8,"Minimum 8 characters is required"]
    }
},{timestamps:true})


let userModel=mongoose.model("users",userSchema);


app.post("/register",(req,res)=>{
    let body=req.body;
    userModel.create(body)
.then(()=>console.log("User registered"))
.catch((err)=>console.log(err))
})

app.get("/users",(req,res)=>{
    userModel.find()
    .then((data)=>console.log(data))
    .catch((err)=>console.log(err))
})

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Atlas Database is connected")
})
.catch((err)=>{
    console.log(err)
})
app.listen(process.env.port||3000,()=>{
    console.log("Server is running on port 3000")
})
