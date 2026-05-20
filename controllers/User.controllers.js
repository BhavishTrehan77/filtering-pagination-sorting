const serviceData=require('../services/user.services')
const {validationResult}=require('express-validator')
const jwt=require('jsonwebtoken')
const User = require('../models/User.models')

const getData=async(req,resp)=>{
    const errors=validationResult(req)
    if(!errors.isEmpty()){
        return resp.json({
            success:false,
            errors:errors.array()
        })
    }
    const data=await serviceData.getingdata(req.query)
    resp.json(data)
}
const getDataCursor=async(req,resp)=>{
       const errors=validationResult(req)
    if(!errors.isEmpty()){
        return resp.json({
            success:false,
            errors:errors.array()
        })
    }
    const data=await serviceData.getUserWithCursor(req.query)
    resp.json(data)
}
const postData=async(req,resp)=>{
       const errors=validationResult(req)
    if(!errors.isEmpty()){
        return resp.json({
            success:false,
            errors:errors.array()
        })
    }
    const data=await serviceData.postingdata(req.body)
    resp.json(data)
}
const patchData=async(req,resp)=>{
       const errors=validationResult(req)
    if(!errors.isEmpty()){
        return resp.json({
            success:false,
            errors:errors.array()
        })
    }
    const data=await serviceData.patchingdata(req.params.id,req.body)
    resp.json(data)
}
const deleteData=async(req,resp)=>{
       const errors=validationResult(req)
    if(!errors.isEmpty()){
        return resp.json({
            success:false,
            errors:errors.array()
        })
    }
    const data=await serviceData.deletingdata(req.params.id)
    resp.json(data)
}
const Signup=async(req,resp)=>{
    const data=await serviceData.signup(req.body)
    resp.json(data)
}
const Login=async(req,resp)=>{
    const data=await serviceData.login(req.body.email,req.body.password)
    resp.cookie("refreshToken",data.refreshToken,{
         httpOnly:true,
        secure:false,
        sameSite:"strict"
    }).json(data)
}
const RefreshToken=async(req,resp)=>{

    try{

        const refreshToken=req.cookies.refreshToken

        if(!refreshToken){
            return resp.status(401).json({
                success:false,
                message:"No refresh token"
            })
        }

        const decoded=jwt.verify(
            refreshToken,
            "refsecretkey"
        )

        const user=await User.findById(decoded.id)

        if(!user || user.refreshToken!==refreshToken){
            return resp.status(403).json({
                success:false,
                message:"Invalid refresh token"
            })
        }

        // NEW ACCESS TOKEN
        const newAccessToken=jwt.sign(
            {
                id:user._id,
                role:user.role
            },
            "secretkey",
            {
                expiresIn:"15m"
            }
        )

        resp.json({
            success:true,
            accessToken:newAccessToken
        })

    }catch(err){

        resp.status(500).json({
            success:false,
            message:err.message
        })

    }
}

module.exports={
    getData,
    postData,
    patchData,
    deleteData,
    getDataCursor,
    Signup,
    Login,
    RefreshToken
}
