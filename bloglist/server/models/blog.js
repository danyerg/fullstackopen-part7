const mongoose=require('mongoose')

const esquema_blog=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    author:String,
    url:{
        type:String,
        required:true
    },
    likes:Number,
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'usuario'
    },
    comments:[
        {
            type:String
        }
    ]
})

esquema_blog.set('toJSON',{
    transform:(document,returneObject)=>{
        returneObject.id=returneObject._id.toString()
        delete returneObject.__v
        delete returneObject._id
    }
})

module.exports=mongoose.model('blog',esquema_blog)