import axios from 'axios'

const base_url = '/api/blogs'
let token

const set_token = new_token => {
  token = `Bearer ${new_token}`
}

const create = async nuevo_blog => {
  const config = {headers: {Authorization: token}}
  const response = await axios.post(base_url, nuevo_blog, config)
  return response.data
}

const update = async (id, blog_actualizado) => {
  const res = await axios.put(`${base_url}/${id}`, blog_actualizado)
  return res.data
}

const get_blogs = async () => {
  const res = await axios.get(base_url)
  return res.data
}

const eliminar = async id => {
  const config = {headers: {Authorization: token}}
  const res = await axios.delete(`${base_url}/${id}`, config)
  return res.data
}

const add_comment = async (id, comment) => {
  const res = await axios.post(`${base_url}/${id}/comments`, {comment})
  return res.data
}

export default {set_token, create, get_blogs, update, eliminar, add_comment}