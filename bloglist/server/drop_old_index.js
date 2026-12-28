require('dotenv').config()
const dns=require('dns')
dns.setServers(['8.8.8.8','8.8.4.4'])
const mongoose=require('mongoose')

const borrar_indice=async(uri,nombre)=>{
  await mongoose.connect(uri)
  try{
    await mongoose.connection.collection('usuarios').dropIndex('user_name_1')
    console.log(`indice user_name_1 eliminado en ${nombre}`)
  }catch(e){
    console.log(`${nombre}:`,e.message)
  }
  await mongoose.connection.close()
}

const main=async()=>{
  await borrar_indice(process.env.MONGODB_URI,'blogApp')
  await borrar_indice(process.env.TEST_MONGODB_URI,'blogApp_test')
}

main()