const jwt=require('jsonwebtoken')


const Auth=async(req,resp,next)=>{
    try{
    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
        const token=req.headers.authorization.split(" ")[1]
        if(!token){
            throw new Error("token not defined")
        }
        const decode=jwt.verify(token,"secretkey")
        req.user=decode
        next()
    }
    return resp.json({
        message:"you are unauthenticated to do this"
    })

    }catch(err){
        resp.json({
            success:false,
            err:err.array()
        })
    }

}
module.exports=Auth