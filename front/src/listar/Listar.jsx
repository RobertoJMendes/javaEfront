import { Link } from "react-router-dom"
import { useListar } from "./use.listar"

function Listar() {
  const { data, setData, message, setMessage, messageDelete, setMessageDelete, page, setPage, lastPage, setLastPage, params, id, getUsers, deleteUser } = useListar()
  console.log(data)
  return (
    <>
  <Link to='/'><button type='button'>App Cadastrar</button></Link>
<div className='msg'>
  { message ? <p> {message} </p> : <p className='msgVazio'></p> }
  { messageDelete ? <p className='delete'> {messageDelete} </p> : <p className='msgVazio'></p> }
</div>
  
  {data.map(user => (
    <div className="user" key={user.id}>
      <span>Id: {user.id}</span><br />
      <span>Nome: {user.name}</span><br />
      <span>e-mail: {user.email}</span><br /><br />
      <a href={`/visualizar/${user.id}`}><button>Visualizar</button> </a>
      <a href={`/editar/${user.id}`}><button>Editar</button> </a>
      <button onClick={() => deleteUser(user.id)}>Excluir</button>
      <hr />
      
    </div>
  ))}

  { page !== 1 ?
                <button type='button'
                onClick={ () => getUsers(1) } >Primeira</button>
                : <button type='button' disabled>Primeira</button> } {" "}

  { page !== 1 ?
                <button type='button'
                onClick = {() => getUsers(page - 1)} >{page - 1}</button>
                : "" } {" "}

  <button type='button' style={{color:"red"}} >{page}</button> {" "}

  { page + 1 <= lastPage ?
                <button type='button'
                onClick = {() => getUsers(page + 1) } >{page + 1}</button>
                : "" }{" "}

  { page !== lastPage ?
                <button type='button'
                onClick={ () => getUsers(lastPage) } >Última</button>
                : <button type='button' disabled>Última</button> }
  </>
  )
}
export default Listar