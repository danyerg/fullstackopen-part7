const user_router=require('express').Router()
const user=require('../models/user.js')
const bcrypt=require('bcryptjs')

user_router.get('/',async(req,res,next)=>{
    try{
        const resultado=await user.find({})
        .populate('blogs',{title:1,author:1,url:1,likes:1})
        res.json(resultado)
    }catch(error){next(error)}
})

user_router.post('/',async(req,res,next)=>{
    try{
        const body=req.body

        if(!body.username || body.username.length<3){
            return res.status(400).json({error:'username invalido'})
        }

        if(!body.password || body.password.length<3){
            return res.status(400).json({error:'password invalido'})
        }

        const password_hash=await bcrypt.hash(body.password,10)

        const new_user=new user({
            username:body.username,
            name:body.name,
            password_hash:password_hash
        })

        const resultado=await new_user.save()
        res.status(201).json(resultado)
    }catch(error){next(error)}
})

module.exports=user_router