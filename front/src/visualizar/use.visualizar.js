import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { selectUserAxios } from "../axios/axios"

export const useVisualizar = () => {
const [data, setData] = useState ({ id:'', name:"", email:"" })
const params = useParams()
const {id} = params

const getUser = async() => {
const response = await selectUserAxios(id).then((response) => {
    setData(response.data.user)
}).catch((error) => {
    setData(error.response.data.mensagem)
})}
useEffect(() => {
    getUser()
},[id])
return {
    data, setData,
    params, id,
    getUser
}}