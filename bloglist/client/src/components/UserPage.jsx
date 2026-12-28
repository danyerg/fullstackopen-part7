import {useState,useEffect} from 'react'
import {useParams} from 'react-router-dom'
import users_services from '../services/users'

const UserPage=()=>{
  const id=useParams().id
  const [users,actualizar_users]=useState([])

  useEffect(()=>{
    users_services.get_users().then(datos=>actualizar_users(datos))
  },[])

  const usuario=users.find(u=>u.id===id)

  if(!usuario){
    return null
  }

  return(
    <div>
      <h2>{usuario.name}</h2>
      <h3>added blogs</h3>
      <ul>
        {usuario.blogs.map(b=>(
          <li key={b.id}>{b.title || b.titulo}</li>
        ))}
      </ul>
    </div>
  )
}

export default UserPage