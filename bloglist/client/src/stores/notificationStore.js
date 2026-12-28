import {create} from 'zustand'

const useNotificationStore=create(set=>({
  mensaje:null,
  mostrar_notificacion:(texto,tipo)=>{
    set(()=>({mensaje:{texto,tipo}}))
    setTimeout(()=>{
      set(()=>({mensaje:null}))
    },5000)
  }
}))

export const useNotification=()=>useNotificationStore(state=>state.mensaje)
export const useNotificationActions=()=>useNotificationStore(state=>state.mostrar_notificacion)