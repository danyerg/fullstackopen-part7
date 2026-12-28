import {Link} from 'react-router-dom'

const NotFound = () => {
  return (
    <div style={{padding: 10}}>
      <h2>Page not found</h2>
      <p>La ruta que buscas no existe.</p>
      <Link to="/">volver a blogs</Link>
    </div>
  )
}

export default NotFound
