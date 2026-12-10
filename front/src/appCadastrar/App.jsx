import './App.css'
import '../index.css'
import { Link } from 'react-router-dom'
import { useApp } from './use.app'

function App() {
  const { data, setData, message, setMessage, addUser, valueInput } = useApp()
  return (
    <>
      <div>
      <Link to='/listar' ><button type='button'>Listar</button></Link>
      <h1>Cadastrar Usuário</h1>

      { message ? <p> {message} </p> : "" }

      <form onSubmit={addUser}>
        <label>Nome</label><br />
        <input type='text' name='name' placeholder='Digite seu Nome' onChange={valueInput} value={data.name} />
        <br />
        <br />
        <label>E-mail</label><br />
        <input type='email' name='email' placeholder='Digite seu e-mail' onChange={valueInput} value={data.email}/>
        <br />
        <br />
        <button type='submit'>Enviar</button>
      </form>
      </div>
    </>
  )
}

export default App

//import { useState } from 'react'
//import axios from 'axios'
/*
const [data, setData] = useState({ name:'', email:'' })
const [message, setMessage] = useState("")
const valueInput = (e) => setData({...data,[e.target.name]: e.target.value})

const addUserr = async (e) => {
  e.preventDefault();

  const headers = { 'headers' : { 'Content-Type' : 'application/json' } }
  
  await axios.post ('http://localhost:8080/users', data, headers)
  .then((res) => {
    setMessage(res.data.mensagem)
    setData({ name:'', email:'' })
  }).catch((error) => {
    if (error.res) {
      setMessage(error.res.data.mensagem)
    } else {
      setMessage("Erro: Tente novamente mais Tarde!")
    }
  })
}
*/