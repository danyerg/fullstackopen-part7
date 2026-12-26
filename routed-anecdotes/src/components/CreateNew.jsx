import {useNavigate} from 'react-router'
import {useField,useAnecdotes} from '../hooks'

const CreateNew=()=>{
  const content=useField('text')
  const author=useField('text')
  const info=useField('text')
  const {addAnecdote}=useAnecdotes()
  const navigate=useNavigate()

  const {reset:reset_content,...content_field}=content
  const {reset:reset_author,...author_field}=author
  const {reset:reset_info,...info_field}=info

  const handle_submit=async(e)=>{
    e.preventDefault()
    await addAnecdote({
      content:content.value,
      author:author.value,
      info:info.value,
      votes:0
    })
    navigate('/')
  }

  const handle_reset=(e)=>{
    e.preventDefault()
    reset_content()
    reset_author()
    reset_info()
  }

  return(
    <div>
      <h2>create a new anecdote</h2>
      <form onSubmit={handle_submit}>
        <div>
          content
          <input name="content" {...content_field} />
        </div>
        <div>
          author
          <input name="author" {...author_field} />
        </div>
        <div>
          url for more info
          <input name="info" {...info_field} />
        </div>
        <button>create</button>
        <button onClick={handle_reset}>reset</button>
      </form>
    </div>
  )
}

export default CreateNew