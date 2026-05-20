const mongoose=require('mongoose')


const Schemadata=new mongoose.Schema({
    title:{
        type:String
    },
    content:{
        type:String
    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    }
})

const Post=mongoose.model('Post',Schemadata)
module.exports=Post