import axios from 'axios'

const base_url='/api/users'

const get_users=async()=>{
  const res=await axios.get(base_url)
  return res.data
}

export default {get_users}