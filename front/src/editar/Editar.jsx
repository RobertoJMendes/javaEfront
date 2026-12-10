import { Link } from 'react-router-dom' //import { useEffect, useState } from 'react'//import { getUserAxios, selectUserAxios, updateUserAxios } from '../axios/axios'
import { useEditar } from './use.editar'

const Editar = () => {
const {
    data, setData,
    message, setMessage,
    params, valueInput,
    getUser, editUser
} = useEditar()

return (
    <div>
        <h3>
            Editar Usuário
        </h3>
        {message ? <p>{message}</p> : ""}
        <Link to='/listar'><button type='button'>Voltar</button></Link><br /><br />
        <form onSubmit={editUser} >
        <div hidden>{data.id}</div>
        <label >Nome:  </label>
        <input type='text' name='name' placeholder='Digite se Nome' value={data.name} onChange={valueInput} ></input><br /><br />
        
        <label >e-mail:  </label>
        <input type='text' name='email' placeholder='Digite se Nome' value={data.email} onChange={valueInput} ></input><br /><br />
        
        <button type='submit' style={{color:'yellow'}}> Salvar! </button>
        </form>
    </div>
)}
export default Editar