const express = require('express');
const { Op } = require('sequelize');
const db = require('../db/models');

const router = express.Router();
const USER_ATTRIBUTES = ['id', 'name', 'email'];

function validarDadosUsuario({ name, email }) {
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

  if (!cleanName || !cleanEmail) {
    return { erro: 'Nome e e-mail são obrigatórios!' };
  }

  return { cleanName, cleanEmail };
}

// LISTAR USUÁRIOS (COM PAGINAÇÃO)
router.get('/users', async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = 5;

    const { count: total, rows: users } = await db.Users.findAndCountAll({
      attributes: USER_ATTRIBUTES,
      order: [['id', 'ASC']],
      offset: (page - 1) * limit,
      limit,
    });

    const lastPage = total > 0 ? Math.ceil(total / limit) : 1;

    return res.status(200).json({
      users,
      paginacao: {
        path: '/users',
        page,
        prev_page_url: page > 1 ? page - 1 : false,
        next_page_url: page < lastPage ? page + 1 : false,
        lastPage,
        total,
      },
    });
  } catch (error) {
    console.error('Erro ao listar usuários:', error);
    return res.status(500).json({ mensagem: 'Erro interno ao buscar usuários.' });
  }
});

// BUSCAR USUÁRIO POR ID
router.get('/users/:id', async (req, res) => {
  try {
    const user = await db.Users.findByPk(req.params.id, {
      attributes: USER_ATTRIBUTES,
    });

    if (!user) {
      return res.status(404).json({ mensagem: 'Usuário não cadastrado!' });
    }

    return res.status(200).json({ user });
  } catch (error) {
    console.error('Erro ao buscar usuário:', error);
    return res.status(500).json({ mensagem: 'Erro ao buscar usuário.' });
  }
});

// CADASTRAR USUÁRIO
router.post('/users', async (req, res) => {
  try {
    const { erro, cleanName, cleanEmail } = validarDadosUsuario(req.body);
    if (erro) {
      return res.status(400).json({ mensagem: erro });
    }

    const emailExiste = await db.Users.findOne({ where: { email: cleanEmail } });
    if (emailExiste) {
      return res.status(400).json({ mensagem: 'E-mail já cadastrado!' });
    }

    const newUser = await db.Users.create({
      name: cleanName,
      email: cleanEmail,
    });

    return res.status(201).json({
      mensagem: 'Usuário cadastrado com sucesso!',
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error('Erro ao cadastrar usuário:', error);
    return res.status(500).json({ mensagem: 'Erro ao cadastrar usuário.' });
  }
});

// EDITAR USUÁRIO
router.put('/users', async (req, res) => {
  try {
    const { id } = req.body;
    const { erro, cleanName, cleanEmail } = validarDadosUsuario(req.body);

    if (!id || erro) {
      return res.status(400).json({ mensagem: 'Erro: Verifique os dados enviados!' });
    }

    const emailEmUso = await db.Users.findOne({
      where: {
        email: cleanEmail,
        id: { [Op.ne]: id },
      },
    });

    if (emailEmUso) {
      return res.status(400).json({ mensagem: 'Este e-mail já pertence a outro usuário!' });
    }

    const [updatedRows] = await db.Users.update(
      { name: cleanName, email: cleanEmail },
      { where: { id } }
    );

    if (updatedRows === 0) {
      return res.status(404).json({ mensagem: 'Usuário não encontrado para edição!' });
    }

    return res.status(200).json({ mensagem: 'Usuário editado com sucesso!' });
  } catch (error) {
    console.error('Erro ao editar usuário:', error);
    return res.status(500).json({ mensagem: 'Erro ao editar usuário.' });
  }
});

// EXCLUIR USUÁRIO
router.delete('/users/:id', async (req, res) => {
  try {
    const deletedRows = await db.Users.destroy({
      where: { id: req.params.id },
    });

    if (deletedRows === 0) {
      return res.status(404).json({ mensagem: 'Usuário não encontrado!' });
    }

    return res.status(200).json({ mensagem: 'Usuário excluído com sucesso!' });
  } catch (error) {
    console.error('Erro ao excluir usuário:', error);
    return res.status(500).json({ mensagem: 'Erro ao excluir usuário.' });
  }
});

module.exports = router;
