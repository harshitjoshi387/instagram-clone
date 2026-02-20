 const express= require("express")
const userModel = require("../model/user.model")
const crypto = require('crypto')
const jwt = require("jsonwevtoken")

 const authRouter= express.Router()


 authRouter.post('/register', async(req,res)=>{

    const{email,username,password,bio,profileImage}=req.body

    const isUserAlreadyExists= await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    if(isUserAlreadyExists){
        return res.status(409)
        .json({
            message:"User already exists" +(isUserAlreadyExists.email ==
            email? "Email already exists":"username already exists"
            )
        })
    }
    const hash = crypto.createHash('sha256').update(password).digest('hex')

    const user= await userModel.create({
        username,
        email,
        bio,
        profileImage,
        password:hash
    })

    const token= jwt.sign({
        id:user._id
    },process.env.JWT_SECRET,{expiresIn:"7d"})
 })