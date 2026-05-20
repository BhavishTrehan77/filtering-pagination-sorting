const express=require('express')
const { getData,postData } = require('../controllers/Post.controller')
const router=express.Router()


router.get("/",getData)
router.post("/",postData)


module.exports=router