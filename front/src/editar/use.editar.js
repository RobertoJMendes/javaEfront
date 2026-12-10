import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { selectUserAxios, updateUserAxios } from "../axios/axios"

export const useEditar = () => {
const [data, setData] = useState ({ id:'', name:"", email:"" })
const [message, setMessage] = useState("")
const params = useParams()
const {id} = params

const getUser = async() => {
    if(id === undefined || !id){
        setMessage ("Erro: Usuário não encontrado!")
    }
    const response = await selectUserAxios(id).then((response) => {
        //console.log(response.data)
        setData(response.data.user)
    }).catch((error) => {
        if (error.response) {
            setMessage(error.response.data.mensagem)
        } else {
            setMessage ("Erro: Tente novamente, mais tarde! ")
        }
    })
}
useEffect(() => {
    getUser()
},[])

const valueInput = (e) => setData({...data, [e.target.name] : e.target.value})

const editUser = async (e) => {
    e.preventDefault()
    const response = await updateUserAxios(data).then((response) => {
            setMessage(response.data.mensagem)
        }).catch((error) => {
            if (error.response) {
                setMessage(error.response.data.mensagem)
            } else {
                setMessage("Erro: Tente novamente mais tarde!")
            }
        })}
return {
    data, setData,
    message, setMessage,
    params, valueInput,
    getUser, editUser
}}