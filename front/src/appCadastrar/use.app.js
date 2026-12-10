import { useState } from "react"//import axios from 'axios'
import { postUser } from "../axios/axios"

export const useApp = () => {
const [data, setData] = useState({ id:'', name:'', email:'' })
const [message, setMessage] = useState("")
const valueInput = (e) => setData({...data,[e.target.name]: e.target.value})

const addUser = async (e) => {
  e.preventDefault();
  const response = await postUser(data).then((response) => {//console.log(response.data)
    setMessage(response.data.mensagem)
    setData({ name:'', email:'' })
  }).catch((error) => {
    if (error.response) {
      setMessage(error.response.data.mensagem)
    } else {
      setMessage("Erro: Tente novamente mais Tarde!")
    }
  })
}
return { data, setData, message, setMessage, addUser, valueInput }
}