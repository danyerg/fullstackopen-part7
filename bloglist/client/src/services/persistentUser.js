const clave='usuario_logeado'

export const getUser=()=>{
  const usuario_guardado=window.localStorage.getItem(clave)
  return usuario_guardado?JSON.parse(usuario_guardado):null
}

export const saveUser=(user)=>{
  window.localStorage.setItem(clave,JSON.stringify(user))
}

export const removeUser=()=>{
  window.localStorage.removeItem(clave)
}