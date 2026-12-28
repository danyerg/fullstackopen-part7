import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {TextField,Button} from '@mui/material'

const Login_form=({login})=>{
  const [username,actualizar_username]=useState('')
  const [password,actualizar_password]=useState('')
  const navigate=useNavigate()

  const handle_submit=async event=>{
    event.preventDefault()
    const exito=await login({username,password})
    actualizar_username('')
    actualizar_password('')
    if(exito){
      navigate('/')
    }
  }

  return(
    <div>
      <h2>Log in to application</h2>
      <form onSubmit={handle_submit}>
        <TextField
          label="username"
          value={username}
          onChange={({target})=>actualizar_username(target.value)}
        />
        <TextField
          label="password"
          type="password"
          value={password}
          onChange={({target})=>actualizar_password(target.value)}
        />
        <Button variant="contained" type="submit">login</Button>
      </form>
    </div>
  )
}

export default Login_form