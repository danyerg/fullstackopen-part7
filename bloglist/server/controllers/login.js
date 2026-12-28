const jwt=require('jsonwebtoken')
const bcrypt=require('bcryptjs')
const login_router=require('express').Router()
const user=require('../models/user')

login_router.post('/',async(req,res,next)=>{
    try{
        const body=req.body
        const password_url=body.password

        const usuario=await user.findOne({username:body.username})

        let comprobar_password=false
        if(usuario){
            comprobar_password=await bcrypt.compare(password_url,usuario.password_hash)
        }

        if(!comprobar_password){
            return res.status(401).json({error:'contraseña o usuario invalido'})
        }

        const datos_token={
            username:usuario.username,
            id:usuario._id
        }

        const token=jwt.sign(datos_token,process.env.SECRET)

        res.status(200).send({token,username:usuario.username,name:usuario.name})
    }catch(error){next(error)}
})

module.exports=login_router