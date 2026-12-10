require('dotenv').config();
const express = require('express');
const cors = require('cors');
const usersRouter = require('./controllers/users');

const app = express();

app.use(
  cors({
    origin: '*',
    methods: ['GET', 'PUT', 'POST', 'DELETE'],
    allowedHeaders: ['Content-Type'],
  })
);

app.use(express.json());
app.use('/', usersRouter);

module.exports = app;
