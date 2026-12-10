import { useEffect, useState } from 'react'
import { deleteAxios, getUsersAxios } from "../axios/axios"
import { useParams } from 'react-router-dom'

export const useListar = () => {
const [data, setData] = useState ([])
const [message, setMessage] = useState("")
const [messageDelete, setMessageDelete] = useState("")
const [page, setPage] = useState ("")
const [lastPage, setLastPage] = useState ("")
const params = useParams()
const {id} = params

const getUsers = async (page) => {
    if ( page === undefined){ page = 1 }
    setPage(page)
    const response = await getUsersAxios(page).then ((response) => {
        setData(response.data.users)
        setLastPage(response.data.paginacao.lastPage)
    }).catch((error) => {
    if (error.response) {
        setMessage (error.response.data.mensagem)
    } else {
        setMessage("Erro: Tente mais tarde!")
    }})}

const deleteUser = async (idUser) => {
    const response = await deleteAxios(idUser).then ((response) => {
        setMessageDelete(response.data.mensagem)
        getUsers()
    }).catch(() => {
    if (error.response) {
        setMessageDelete(error.response.data.mensagem)
    } else {
        setMessageDelete("Erro: Tente novamente mais tarde!")
    }})}

useEffect(() => {
    getUsers()
},[])
return {
    data, setData,
    message, setMessage,
    messageDelete, setMessageDelete,
    page, setPage,
    lastPage, setLastPage,
    params, id,
    getUsers, deleteUser
}}