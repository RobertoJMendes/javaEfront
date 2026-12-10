import { Link } from 'react-router-dom'
import { useVisualizar } from './use.visualizar'

const Visualizar = () => {
const {
    data, setData,
    params, id,
    getUser
} = useVisualizar()
return (
<div>
    <span>Id: {data.id}</span><br />
    <span>Nome: {data.name}</span><br />
    <span>e-mail: {data.email}</span><br />
    <Link to='/listar'><button type='button'>Voltar</button></Link>
</div>
)}
export default Visualizar