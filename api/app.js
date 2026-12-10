/*eslint-disable*/
const express = require("express")
// Importar a biblioteca para permitir conexões externas
const cors = require('cors')

const app = express()

// Criar a middleware para receber os dados no corpo da requisição
app.use(express.json())

// Criar o middleware para permitir requisições externas
app.use ((req, res, next) => {
    // Qualquer endereço pode fazer a requisição
    res.header("Access-Control-Allow-Origin", "*")

    // Tipos de métodos que a Api aceita
    res.header("Access-Control-Allow-Methods", "GET, PUT, POST, DELETE")

    // Permite o envio de dados para Api
    res.header("Access-Control-Allow-Headers", "Content-Type")

    // Executar o cors
    app.use(cors())
    // Quando não houve erro deve continuar o processamento
    next()
})
    //Teste da conexão com o banco de dados
    //const db = require("./db/models")

// Incluir as Controllers
const users = require('./controllers/users')

// Cria as rotas
app.use('/', users)

module.exports = app;