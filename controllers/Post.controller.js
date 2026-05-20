const serviceData=require('../services/post.services')

const getData=async(req,resp)=>{
    const data=await serviceData.getingdata()
    resp.json(data)
}
const postData=async(req,resp)=>{
    const data=await serviceData.postingdata(req.body)
    resp.json(data)
}

module.exports={
    getData,
    postData
}