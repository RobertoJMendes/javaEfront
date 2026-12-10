import { Link } from "react-router-dom";
import { useListar } from "./use.listar";

function Listar() {
  const {
    data,
    message,
    messageDelete,
    deletingId,
    page,
    lastPage,
    getUsers,
    deleteUser
  } = useListar();

  const confirmarExclusao = (user) => {
    if (window.confirm(`Deseja realmente excluir o usuário ${user.name}?`)) {
      deleteUser(user.id);
    }
  };

  return (
    <>
      <Link to='/'>
        <button type='button'>App Cadastrar</button>
      </Link>

      <div className='msg'>
        {message && <p>{message}</p>}
        {messageDelete && <p className='delete'>{messageDelete}</p>}
      </div>

      {data.length === 0 ? (
        <p>Nenhum usuário encontrado.</p>
      ) : (
        data.map((user) => {
          const isDeleting = deletingId === user.id;

          return (
            <div className="user" key={user.id}>
              <span>Id: {user.id}</span><br />
              <span>Nome: {user.name}</span><br />
              <span>E-mail: {user.email}</span><br /><br />

              <Link to={`/visualizar/${user.id}`}>
                <button type='button' disabled={isDeleting}>Visualizar</button>
              </Link>{" "}

              <Link to={`/editar/${user.id}`}>
                <button type='button' disabled={isDeleting}>Editar</button>
              </Link>{" "}

              <button
                type='button'
                onClick={() => confirmarExclusao(user)}
                disabled={isDeleting}
              >
                {isDeleting ? 'Excluindo...' : 'Excluir'}
              </button>
              <hr />
            </div>
          );
        })
      )}

      {/* Paginação */}
      <button
        type='button'
        disabled={page === 1}
        onClick={() => getUsers(1)}
      >
        Primeira
      </button>{" "}

      {page > 1 && (
        <>
          <button type='button' onClick={() => getUsers(page - 1)}>
            {page - 1}
          </button>{" "}
        </>
      )}

      <button type='button' style={{ color: "red" }}>
        {page}
      </button>{" "}

      {page + 1 <= lastPage && (
        <>
          <button type='button' onClick={() => getUsers(page + 1)}>
            {page + 1}
          </button>{" "}
        </>
      )}

      <button
        type='button'
        disabled={page === lastPage}
        onClick={() => getUsers(lastPage)}
      >
        Última
      </button>
    </>
  );
}

export default Listar;
