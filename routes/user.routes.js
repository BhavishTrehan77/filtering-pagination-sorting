const express=require('express')
const { getData, postData, patchData, deleteData, getDataCursor, Signup, Login } = require('../controllers/User.controllers')
const Auth = require('../middleware/Auth')
const RBAC = require('../middleware/Rbac')
const router=express.Router()


router.get("/",getData)
router.get("/cursor",getDataCursor)
router.post("/",postData)
router.patch("/:id",patchData)
router.delete("/:id",Auth,RBAC,deleteData)
router.post("/signup",Signup)
router.post("/login",Login)

module.exports=router