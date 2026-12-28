const blogs_router=require('express').Router()
const blog=require('../models/blog')
const middleware=require('../utils/middleware')

blogs_router.get('/',async(req,res,next)=>{
    try{
        const resultado=await blog.find({}).populate('user',{username:1,name:1})
        res.json(resultado)
    }catch(error){next(error)}
})

blogs_router.post('/',middleware.user_extractor,async(req,res,next)=>{
    try{
        const body=req.body
        const usuario=req.user

        const nuevo_datos=new blog({
            title:body.title || body.titulo,
            author:body.author,
            url:body.url,
            likes:body.likes || 0,
            user:usuario._id
        })

        const resultado=await nuevo_datos.save()

        usuario.blogs=usuario.blogs.concat(resultado._id)
        await usuario.save()

        const resultado_populado=await resultado.populate('user',{username:1,name:1})

        res.status(201).json(resultado_populado)
    }catch(error){next(error)}
})

blogs_router.delete('/:id',middleware.user_extractor,async(req,res,next)=>{
    try{
        const buscar_blog=await blog.findById(req.params.id)

        if(buscar_blog===null){
            return res.status(404).json({error:'blog no encontrado'})
        }

        if(buscar_blog.user.toString()!==req.user.id){
            return res.status(401).json({error:'no autorizado'})
        }

        await blog.findByIdAndDelete(req.params.id)
        res.status(204).end()
    }catch(error){next(error)}
})

blogs_router.put('/:id',async(req,res,next)=>{
    const body=req.body

    try{
        const blog_actualizado=await blog
        .findByIdAndUpdate(req.params.id,
            {
                title:body.title || body.titulo,
                author:body.author,
                url:body.url,
                likes:body.likes
            },
            {new:true}).populate('user',{username:1,name:1})

        res.json(blog_actualizado)
    }catch(error){next(error)}
})

blogs_router.post('/:id/comments',async(req,res,next)=>{
    try{
        const body=req.body
        const buscar_blog=await blog.findById(req.params.id)

        if(buscar_blog===null){
            return res.status(404).json({error:'blog no encontrado'})
        }

        buscar_blog.comments=(buscar_blog.comments || []).concat(body.comment)
        await buscar_blog.save()

        const resultado=await buscar_blog.populate('user',{username:1,name:1})

        res.status(201).json(resultado)
    }catch(error){next(error)}
})

module.exports=blogs_router