import './App.css';
import { Link } from 'react-router-dom';
import { useApp } from './use.app';

function App() {
  const { data, message, loading, addUser, valueInput } = useApp();

  return (
    <div>
      <Link to='/listar'>
        <button type='button' disabled={loading}>Listar</button>
      </Link>

      <h1>Cadastrar Usuário</h1>

      {message.text && (
        <p style={{ color: message.type === 'success' ? '#4caf50' : '#ff4d4f' }}>
          {message.text}
        </p>
      )}

      <form onSubmit={addUser}>
        <label>Nome</label><br />
        <input
          type='text'
          name='name'
          placeholder='Digite seu nome'
          onChange={valueInput}
          value={data.name}
          disabled={loading}
          required
        />
        <br /><br />

        <label>E-mail</label><br />
        <input
          type='email'
          name='email'
          placeholder='Digite seu e-mail'
          onChange={valueInput}
          value={data.email}
          disabled={loading}
          required
        />
        <br /><br />

        <button type='submit' disabled={loading}>
          {loading ? 'Salvando...' : 'Enviar'}
        </button>
      </form>
    </div>
  );
}

export default App;
