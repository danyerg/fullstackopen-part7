import {useState} from 'react'
import {useParams,useNavigate} from 'react-router-dom'
import {Paper,Typography,Button,TextField} from '@mui/material'

const Blog=({blogs,actualizar_likes,eliminar_blog,agregar_comentario,user})=>{
    const id=useParams().id
    const navigate=useNavigate()
    const blog=blogs.find(b=>b.id===id)
    const [comment,actualizar_comment]=useState('')

    if(!blog){
        return null
    }

    const handle_delete=async()=>{
        if(window.confirm("¿Seguro que quieres eliminar este blog?")){
            await eliminar_blog(blog)
            navigate('/')
        }
    }

    const handle_comment=async(e)=>{
        e.preventDefault()
        await agregar_comentario(blog,comment)
        actualizar_comment('')
    }

    const username_logueado=user?.username || user?.user_name
    const username_creador=blog.user?.username || blog.user?.user_name

    return(
        <Paper elevation={3} style={{padding:15,marginBottom:10}} className='blog'>
            <Typography variant="h5">{blog.title || blog.titulo} - {blog.author}</Typography>
            <Typography variant="body2" color="text.secondary">{blog.url}</Typography>
            <Typography variant="body1">
                likes: {blog.likes}
                {user && <Button size="small" onClick={()=>actualizar_likes(blog)} style={{marginLeft:10}}>like</Button>}
            </Typography>
            <Typography variant="body2">{blog.user.name}</Typography>
            {username_logueado===username_creador && (
                <Button variant="contained" color="error" size="small" onClick={handle_delete}>delete</Button>
            )}

            <Typography variant="h6" style={{marginTop:15}}>comments</Typography>
            <ul>
                {(blog.comments || []).map((c,i)=><li key={i}>{c}</li>)}
            </ul>
            <form onSubmit={handle_comment}>
                <TextField
                    id="comment"
                    label="comment"
                    value={comment}
                    onChange={({target})=>actualizar_comment(target.value)}
                />
                <Button variant="contained" type="submit" style={{marginLeft:10}}>add comment</Button>
            </form>
        </Paper>
    )
}

export default Blog