import {create} from 'zustand'
import blogs_services from '../services/blogs'

const useBlogStore=create(set=>({
  blogs:[],
  actions:{
    initialize:async()=>{
      const blogs=await blogs_services.get_blogs()
      set(()=>({blogs}))
    },
    add_blog:async(nuevo_blog)=>{
      const blog_guardado=await blogs_services.create(nuevo_blog)
      set(state=>({blogs:state.blogs.concat(blog_guardado)}))
      return blog_guardado
    },
    like_blog:async(blog)=>{
      const blog_actualizado={...blog,likes:blog.likes+1}
      const res=await blogs_services.update(blog.id,blog_actualizado)
      set(state=>({blogs:state.blogs.map(buscar=>buscar.id===res.id?res:buscar)}))
      return res
    },
    delete_blog:async(id)=>{
      await blogs_services.eliminar(id)
      set(state=>({blogs:state.blogs.filter(buscar=>buscar.id!==id)}))
    },
    comment_blog:async(id,comment)=>{
      const blog_actualizado=await blogs_services.add_comment(id,comment)
      set(state=>({blogs:state.blogs.map(buscar=>buscar.id===id?blog_actualizado:buscar)}))
      return blog_actualizado
    }
  }
}))

export const useBlogs=()=>useBlogStore(state=>state.blogs)
export const useBlogActions=()=>useBlogStore(state=>state.actions)