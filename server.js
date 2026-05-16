require('dotenv').config()
const express=require('express')
const mongoose=require('mongoose')
const router = require('./routes/user.routes')
const {body}=require('express-validator')
const User = require('./models/User.models')
const app=express()
app.use(express.json())



async function connectDB(){
    await mongoose.connect(process.env.MONGO_URI)
    console.log("connected to mongoATLAS")
}
connectDB()

const validation=[
    body('name').notEmpty().withMessage("Name is required").isLength({min:3,max:20}).withMessage("Name must be between 3 to 20"),
    body('email').isEmail().withMessage("Invalid email formaat").notEmpty().withMessage("email si required "),
    body('password').notEmpty().withMessage("Password is required").isLength({min:6}).withMessage("password must be atleast 6 character long"),
    body('name').custom(async(value)=>{
        const user=await User.findOne({name:value})
        if(user){
            throw new Error("name already taken")
        }
    })
]

app.use("/api/v1/data",validation,router)



app.listen(3000)


