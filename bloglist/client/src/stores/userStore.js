import {create} from 'zustand'
import {getUser,saveUser,removeUser} from '../services/persistentUser'
import blogs_services from '../services/blogs'

const useUserStore=create(set=>({
  user:null,
  actions:{
    inicializar_usuario:()=>{
      const user_guardado=getUser()
      if(user_guardado){
        set(()=>({user:user_guardado}))
        blogs_services.set_token(user_guardado.token)
      }
    },
    iniciar_sesion:(user_logeado)=>{
      saveUser(user_logeado)
      blogs_services.set_token(user_logeado.token)
      set(()=>({user:user_logeado}))
    },
    cerrar_sesion:()=>{
      removeUser()
      set(()=>({user:null}))
    }
  }
}))

export const useUser=()=>useUserStore(state=>state.user)
export const useUserActions=()=>useUserStore(state=>state.actions)