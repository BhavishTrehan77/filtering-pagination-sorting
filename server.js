require('dotenv').config()
const express=require('express')
const mongoose=require('mongoose')
const router = require('./routes/user.routes')
const app=express()
app.use(express.json())



async function connectDB(){
    await mongoose.connect(process.env.MONGO_URI)
    console.log("connected to mongoATLAS")
}
connectDB()



app.use("/api/v1/data",router)



app.listen(3000)


