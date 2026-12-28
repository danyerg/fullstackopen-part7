import {useEffect} from 'react'
import login_services from './services/login'
import Blog_form from './components/Blog_form'
import Login_form from './components/Login_form'
import {Routes,Route,Link,useNavigate,useLocation} from 'react-router-dom'
import Blog_list from './components/Blog_list'
import Blog from './components/Blog'
import ErrorBoundary from './components/ErrorBoundary'
import NotFound from './components/NotFound'
import Users from './components/Users'
import UserPage from './components/UserPage'
import {useNotification,useNotificationActions} from './stores/notificationStore'
import {useBlogs,useBlogActions} from './stores/blogStore'
import {useUser,useUserActions} from './stores/userStore'

//contiewne estilos de ui (estilos visuales)    
import {Container,Alert,AppBar,Toolbar,Button} from '@mui/material'


const App=()=>{

    //user y acciones desde zustand
    const user=useUser()
    const {inicializar_usuario,iniciar_sesion,cerrar_sesion}=useUserActions()

    //blogs y acciones desde zustand
    const blogs=useBlogs()
    const {initialize,add_blog,like_blog,delete_blog,comment_blog}=useBlogActions()

    //notificacion desde zustand
    const mensaje_notificacion=useNotification()
    const mostrar_notificacion=useNotificationActions()

    //cambia la url en un evento determinado
    const navigate=useNavigate()

    //ruta actual, para reiniciar el ErrorBoundary al navegar
    const location=useLocation()


    //se ejecutar al recargar la pagina una sola vez
    useEffect(()=>{

        const cargar_datos=async()=>{
            //lee usuario guardado y setea token si existe
            inicializar_usuario()

            //muestra los blogs de la db
            await initialize()
        }

        cargar_datos()

    },[inicializar_usuario,initialize])

    //cerrar seccion
    const handle_logout=()=>{
        cerrar_sesion()
        navigate('/')
    }

    //enviar datos del blog nuevo
    const handle_blog=async(crear_blog)=>{

        try{

            //crea el nuevo blog lo guarda y lo pone al final de la lista
            const blog_guardado=await add_blog(crear_blog)

            // Un pequeño aviso para confirmar
            mostrar_notificacion(`Blog '${blog_guardado.title || blog_guardado.titulo}' creado exitosamente`, "success")

            navigate('/')


        }catch(error){
            console.error('ERROR create:',error)
            mostrar_notificacion("error al crear el blog", "error")
        }}

    //enviar datos del login
    const handle_login=async(credentials)=>{

        try{

            //recibe 3 datos de controller del bakend (token,username,name)
            const user_logeado=await login_services.login(credentials)
            iniciar_sesion(user_logeado)

            //avisa a login_form si debe navegar o no
            return true

        }catch(error){
            console.error('ERROR login:',error)
            mostrar_notificacion("Usuario o contraseña incorrectos", "error")

            //avisa a login form si debe navegar o no
            return false
        }
    }

    //actualiza likes con zustand
    const actualizar_likes=async(blog)=>{
        try{
            await like_blog(blog)
        }catch(error){
            console.error('ERROR like:',error)
            mostrar_notificacion("error al actualizar el like","error")
        }
    }

    //elimina blogs con zustand
    const eliminar_blog=async(blog)=>{
        try{
            await delete_blog(blog.id)
        }catch(error){
            console.error('ERROR delete:',error)
            mostrar_notificacion("error al eliminar el blog","error")
        }
    }

    //agrega comentarios con zustand
    const agregar_comentario=async(blog,comment)=>{
        try{
            await comment_blog(blog.id,comment)
        }catch(error){
            console.error('ERROR comment:',error)
            mostrar_notificacion("error al agregar el comentario","error")
        }
    }

    //estilos para lso botones (lo pongo por que lo usa el curso)
    const estilo_boton={'&:hover':{bgcolor:'rgba(255,255,255,0.3)'}}

   return(
    
        <Container>
            
            {mensaje_notificacion && (
                <Alert severity={mensaje_notificacion.tipo} style={{marginTop:10,marginBottom:10}}>
                    {mensaje_notificacion.texto}
                </Alert>
            )}

            <AppBar position="static">
                <Toolbar>
                    <Button color="inherit" component={Link} to="/" sx={estilo_boton}>blogs</Button>
                    <Button color="inherit" component={Link} to="/users" sx={estilo_boton}>users</Button>
                    {user && <Button color="inherit" component={Link} to="/create" sx={estilo_boton}>create new</Button>}
                    {!user && <Button color="inherit" component={Link} to="/login" sx={estilo_boton}>login</Button>}
                    {user && <Button color="inherit" onClick={handle_logout}>logout</Button>}
                </Toolbar>
            </AppBar>

            <ErrorBoundary key={location.pathname}>
                <Routes>
                    
                    <Route path="/" element={
                        <Blog_list
                            blogs={blogs}
                            actualizar_likes={actualizar_likes}
                            eliminar_blog={eliminar_blog}
                            user={user}
                        />
                    } />

                    <Route path="/blogs/:id" element={
                        <Blog
                            blogs={blogs}
                            actualizar_likes={actualizar_likes}
                            eliminar_blog={eliminar_blog}
                            agregar_comentario={agregar_comentario}
                            user={user}
                        />
                    } />
                    <Route path="/create" element={<Blog_form crear_blog={handle_blog} />} />

                    <Route path="/login" element={<Login_form login={handle_login} />} />

                    <Route path="/users" element={<Users />} />

                    <Route path="/users/:id" element={<UserPage />} />

                    <Route path="*" element={<NotFound />} />

                </Routes>
            </ErrorBoundary>
        </Container>
    
)


}

export default App