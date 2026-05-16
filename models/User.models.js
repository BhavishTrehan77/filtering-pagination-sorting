const mongoose=require('mongoose')


const Schemadata=new mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String
    },
    password:{
        type:String
    }
})

const User=mongoose.model('User',Schemadata)

module.exports=User