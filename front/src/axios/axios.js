import axios from 'axios'

const headers = { 'headers' : { 'Content-Type' : 'application/json' } }

export const postUser = async(data) => {
    return await axios.post ('http://localhost:8080/users', data, headers)
}
export const getUsersAxios = async(page) => {
    return await axios.get("http://localhost:8080/users?page=" + page)
}
export const deleteAxios = async(idUser) => {
    return await axios.delete("http://localhost:8080/users/" + idUser )
}
export const selectUserAxios = async(id) => {
    return await axios.get ("http://localhost:8080/users/" + id)
}
export const updateUserAxios = async(data) => {
    return await axios.put('http://localhost:8080/users', data, headers)
}