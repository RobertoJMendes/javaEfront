# API de Usuários (Python + FastAPI)

API RESTful em **Python** para gerenciamento de usuários (CRUD com paginação) conectada ao **MySQL**.

---

## O que é o `venv`?

O **`venv`** (Virtual Environment) é uma pasta isolada que guarda as bibliotecas (FastAPI, SQLAlchemy, etc.) exclusivamente para este projeto. Ele evita conflitos de versões com outros projetos Python instalados no seu computador.

---

## Estrutura do Projeto

```text
apipy/
├── venv/           # Ambiente virtual isolado (não precisa editar)
├── .env            # Senhas e configurações do banco de dados
├── main.py         # Código da API e rotas
└── README.md       # Documentação
```

---

## Como Instalar (Primeira vez)

1. **Crie e ative o ambiente virtual (`venv`):**
```bash
python -m venv venv
venv\Scripts\activate
```
*(Verifique se apareceu `(venv)` antes do caminho no terminal).*

2. **Instale as bibliotecas dentro do `venv`:**
```bash
pip install fastapi uvicorn sqlalchemy pymysql python-dotenv
```

3. **Crie o arquivo `.env` na raiz com:**
```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=clkjava
DB_USERNAME=root
DB_PASSWORD=654321
SERVER_PORT=8080
```

---

## Como Rodar no Dia a Dia

1. Ligue o **MySQL** no painel do XAMPP.
2. No terminal (dentro da pasta `apipy`), ative o `venv` e inicie o servidor:
```bash
venv\Scripts\activate
python main.py
```
* **API rodando em:** `http://localhost:8080`
* **Testar rotas no navegador (Swagger):** `http://localhost:8080/docs`
* **Parar o servidor:** Pressione `Ctrl + C` no terminal.

---

## Rotas Disponíveis

| Método | Rota | O que faz |
| :--- | :--- | :--- |
| **GET** | `/users?page=1` | Lista usuários paginados (5 por página) |
| **GET** | `/users/{id}` | Busca 1 usuário pelo ID |
| **POST** | `/users` | Cadastra novo usuário (`name`, `email`) |
| **PUT** | `/users` | Edita usuário existente (`id`, `name`, `email`) |
| **DELETE** | `/users/{id}` | Exclui usuário pelo ID |
