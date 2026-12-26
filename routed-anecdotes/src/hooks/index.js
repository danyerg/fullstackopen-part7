import {useState,useEffect} from 'react'
import anecdote_services from '../services/anecdotes'

export const useField=(type)=>{
  const [value,actualizar_valor]=useState('')

  const onChange=({target})=>{
    actualizar_valor(target.value)
  }

  const reset=()=>{
    actualizar_valor('')
  }

  return{
    type,
    value,
    onChange,
    reset
  }
}

export const useAnecdotes=()=>{
  const [anecdotes,actualizar_anecdotes]=useState([])

  useEffect(()=>{
    anecdote_services.getAll().then(datos=>actualizar_anecdotes(datos))
  },[])

  const addAnecdote=async(anecdote)=>{
    const anecdote_guardada=await anecdote_services.createNew(anecdote)
    actualizar_anecdotes(prev=>prev.concat(anecdote_guardada))
  }

  const deleteAnecdote=async(id)=>{
    await anecdote_services.remove(id)
    actualizar_anecdotes(prev=>prev.filter(a=>a.id!==id))
  }

  return{anecdotes,addAnecdote,deleteAnecdote}
}