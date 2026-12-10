const express = require('express');
const router = express.Router();
const db = require('../db/models');

// LISTAR USUÁRIOS (COM PAGINAÇÃO)
router.get('/users', async (req, res) => {
  try {
    // Garante que page seja no mínimo 1
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = 5;

    const countUser = await db.Users.count();
    const lastPage = countUser > 0 ? Math.ceil(countUser / limit) : 1;

    const users = await db.Users.findAll({
      attributes: ['id', 'name', 'email'],
      order: [['id', 'ASC']], // 'ASC' é crescente (decrescente seria 'DESC')
      offset: (page - 1) * limit,
      limit,
    });

    const paginacao = {
      path: '/users',
      page,
      prev_page_url: page > 1 ? page - 1 : false,
      next_page_url: page < lastPage ? page + 1 : false,
      lastPage,
      total: countUser,
    };

    return res.status(200).json({ users, paginacao });
  } catch (error) {
    return res.status(500).json({ mensagem: 'Erro interno ao buscar usuários.' });
  }
});

// BUSCAR USUÁRIO POR ID
router.get('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const user = await db.Users.findOne({
      attributes: ['id', 'name', 'email'],
      where: { id },
    });

    if (!user) {
      return res.status(404).json({ mensagem: 'Usuário não cadastrado!' });
    }

    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ mensagem: 'Erro ao buscar usuário.' });
  }
});

// CADASTRAR USUÁRIO
router.post('/users', async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || name.trim() === '' || !email || email.trim() === '') {
      return res.status(400).json({ mensagem: 'Nome e e-mail são obrigatórios!' });
    }

    const userEmail = await db.Users.findOne({ where: { email } });
    if (userEmail) {
      return res.status(400).json({ mensagem: 'E-mail já cadastrado!' });
    }

    const newUser = await db.Users.create({ name, email });

    return res.status(201).json({
      mensagem: 'Usuário cadastrado com sucesso!',
      user: { id: newUser.id, name: newUser.name, email: newUser.email },
    });
  } catch (error) {
    return res.status(500).json({ mensagem: 'Erro ao cadastrar usuário.' });
  }
});

// EDITAR USUÁRIO
router.put('/users', async (req, res) => {
  try {
    const { id, name, email } = req.body;

    if (!id || !name || name.trim() === '' || !email || email.trim() === '') {
      return res.status(400).json({ mensagem: 'Erro: Verifique os dados enviados!' });
    }

    // O update retorna um array onde o primeiro item é o número de linhas afetadas
    const [updatedRows] = await db.Users.update(
      { name, email },
      { where: { id } }
    );

    if (updatedRows === 0) {
      return res.status(404).json({ mensagem: 'Usuário não encontrado para edição!' });
    }

    return res.status(200).json({ mensagem: 'Usuário editado com sucesso!' });
  } catch (error) {
    return res.status(500).json({ mensagem: 'Erro ao editar usuário.' });
  }
});

// EXCLUIR USUÁRIO
router.delete('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // O destroy retorna o número de registros apagados
    const deletedRows = await db.Users.destroy({ where: { id } });

    if (deletedRows === 0) {
      return res.status(404).json({ mensagem: 'Usuário não encontrado!' });
    }

    return res.status(200).json({ mensagem: 'Usuário excluído com sucesso!' });
  } catch (error) {
    return res.status(500).json({ mensagem: 'Erro ao excluir usuário.' });
  }
});

module.exports = router;
