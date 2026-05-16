

const RBAC=async(req,resp,next)=>{
    try{
    if(req.user.role==="admin"){
        next()
    }
    else{
        return resp.json({
            message:"you have no access to do anything here"
        })
    }
    }catch(err){
        return resp.json({
            success:false,
            err:err.array()
        })
    }
}
module.exports=RBAC