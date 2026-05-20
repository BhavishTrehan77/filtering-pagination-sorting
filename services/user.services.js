const { default: mongoose } = require("mongoose")
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const User = require("../models/User.models")

const getingdata=async(query)=>{
    const{name,sortBy}=query
    const page=Number(query.page)
    const limit=Number(query.limit)
    const sortOption={}
    if(sortBy){
        const[q,v]=sortBy.split(":")
        sortOption[q]=v==='asc'?1:-1
    }
    const filter={}
    if(name){
        filter.name=name
    }
    const skip=(page-1)*limit
    return await User.find(filter).sort(sortOption).skip(skip).limit(limit)
}
const getUserWithCursor=async(query)=>{
    const cursor=query.cursor
    const limit=Number(query.limit)||2
    let q={}
    if(cursor && mongoose.Types.ObjectId.isValid(cursor)){
        q={_id:{$lt: new mongoose.Types.ObjectId(cursor)}}
    }
    const data=await User.find(q).sort({_id:-1}).limit(limit+1).lean()
    const hasMore=data.length>limit
    if(hasMore){
        data.pop()
    }
    const hasNext=data.length>0&&hasMore?data[data.length-1]:null
    return{
        data,
        hasMore,
        hasNext,
    }
}
const postingdata=async(data)=>{
    return await User.create(data)
}
const patchingdata=async(id,data)=>{
    return await User.findByIdAndUpdate(id,data)
}
const deletingdata=async(id)=>{
    return await User.findByIdAndDelete(id)
}
const signup=async(data)=>{
    return await User.create(data)
}
const login=async(email,password)=>{
    const user=await User.findOne({email})
    if(!user){
        throw new Error("user not found")
    }
    const isMatch=await bcrypt.compare(password,user.password)
    if(!isMatch){
        throw new Error("password missmatched")
    }
    const accessToken=jwt.sign(
        {
            id:user._id,role:user.role
        },
        "secretkey",
        {expiresIn:"10s"}
    )
    const refreshToken=jwt.sign(
        {
            id:user._id
        },
        "refsecretkey",
        {
            expiresIn:"7d"
        }
    )
    user.refreshToken=refreshToken
    await user.save()
    return{
        success:true,
        accessToken,
        refreshToken,
        user
    }
}


module.exports={
    getingdata,
    postingdata,
    patchingdata,
    deletingdata,
    getUserWithCursor,
    signup,
    login
}