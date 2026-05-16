const serviceData=require('../services/user.services')
const {validationResult}=require('express-validator')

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
    resp.cookie("token",data.token).json(data)
}

module.exports={
    getData,
    postData,
    patchData,
    deleteData,
    getDataCursor,
    Signup,
    Login
}
