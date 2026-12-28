const mongoose=require('mongoose')

const esquema_usuarios=new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
    },
    name:String,
    password_hash:String,
    blogs:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'blog'
        }
    ]
})

esquema_usuarios.set('toJSON',{
    transform:(document,returneObject)=>{
        returneObject.id=returneObject._id.toString()
        delete returneObject._id
        delete returneObject.__v
        delete returneObject.password_hash
    }
})

module.exports=mongoose.model('usuario',esquema_usuarios)