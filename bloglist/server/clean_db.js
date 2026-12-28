require('dotenv').config()
const dns = require('dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])

const mongoose = require('mongoose')
const Blog = require('./models/blog')
const User = require('./models/user')

const limpiar = async () => {
  await mongoose.connect(process.env.MONGODB_URI)
  await Blog.deleteMany({})
  await User.deleteMany({})
  console.log('DB blogApp limpia (blogs y users borrados)')
  await mongoose.connection.close()
}

limpiar().catch(error => {
  console.error('error limpiando db:', error.message)
  process.exit(1)
})