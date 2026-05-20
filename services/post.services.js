const Post = require("../models/post.models");

const getingdata=async()=>{
    return await Post.find({}).populate('author')
}
const postingdata=async(data)=>{
    return await Post.create(data)
}
module.exports={
    getingdata,
    postingdata
}