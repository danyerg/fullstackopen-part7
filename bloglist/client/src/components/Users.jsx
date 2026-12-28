import {useState,useEffect} from 'react'
import {Link} from 'react-router-dom'
import users_services from '../services/users'

const Users=()=>{
  const [users,actualizar_users]=useState([])

  useEffect(()=>{
    users_services.get_users().then(datos=>actualizar_users(datos))
  },[])

  return(
    <div>
      <h2>Users</h2>
      <table>
        <thead>
          <tr>
            <th>user</th>
            <th>blogs created</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u=>(
            <tr key={u.id}>
              <td><Link to={`/users/${u.id}`}>{u.name}</Link></td>
              <td>{u.blogs.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Users