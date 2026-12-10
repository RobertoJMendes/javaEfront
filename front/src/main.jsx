import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './appCadastrar/App.jsx'
import Listar from '../src/listar/Listar.jsx'
import Visualizar from '../src/visualizar/Visualizar.jsx'
import Editar from './editar/Editar.jsx'
import './index.css'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  
  { path: '/', element:<App />},
  { path: '/listar', element:<Listar /> },
  { path: '/visualizar/:id', element:<Visualizar />},
  { path: '/editar/:id', element:<Editar />}
  
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router = {router} />
  </React.StrictMode>,
)