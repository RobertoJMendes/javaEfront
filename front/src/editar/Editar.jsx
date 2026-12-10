import { Link } from 'react-router-dom';
import { useEditar } from './use.editar';

const Editar = () => {
    const { data, message, loading, valueInput, editUser } = useEditar();

    return (
        <div>
            <h3>Editar Usuário</h3>

            {message.text && (
                <p style={{ color: message.type === 'success' ? '#4caf50' : '#ff4d4f' }}>
                    {message.text}
                </p>
            )}

            <Link to='/listar'>
                <button type='button' disabled={loading}>Voltar</button>
            </Link>
            <br /><br />

            <form onSubmit={editUser}>
                <label>Nome: </label>
                <input
                    type='text'
                    name='name'
                    placeholder='Digite seu nome'
                    value={data.name || ''}
                    onChange={valueInput}
                    disabled={loading}
                    required
                />
                <br /><br />

                <label>E-mail: </label>
                <input
                    type='email'
                    name='email'
                    placeholder='Digite seu e-mail'
                    value={data.email || ''}
                    onChange={valueInput}
                    disabled={loading}
                    required
                />
                <br /><br />

                <button type='submit' style={{ color: 'yellow' }} disabled={loading}>
                    {loading ? 'Salvando...' : 'Salvar!'}
                </button>
            </form>
        </div>
    );
};

export default Editar;
