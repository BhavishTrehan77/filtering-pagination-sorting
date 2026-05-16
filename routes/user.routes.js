const express=require('express')
const { getData, postData, patchData, deleteData } = require('../controllers/User.controllers')
const router=express.Router()


router.get("/",getData)
router.post("/",postData)
router.patch("/:id",patchData)
router.delete("/:id",deleteData)

module.exports=router