import os                                        # Lê variáveis de ambiente do sistema operacional
from dotenv import load_dotenv                   # Carrega as chaves do arquivo '.env' para a memória
from fastapi import FastAPI                      # Framework principal para criar a API
from fastapi.middleware.cors import CORSMiddleware # Libera o acesso externo do front-end (CORS)
from routes.users import router as users_router  # Importa o grupo de rotas de 'routes/users.py'

# Carrega o arquivo .env e lê a porta configurada (padrão 8080)
load_dotenv()
PORT = int(os.getenv("SERVER_PORT", 8080))

# Cria a aplicação FastAPI
app = FastAPI(title="API Usuários")

# Libera requisições vindas de qualquer front-end (React, Vue, etc.)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],      # Permite qualquer origem/porta
    allow_credentials=False,  # Obrigatório ser False quando allow_origins é '*'
    allow_methods=["*"],      # Libera GET, POST, PUT, DELETE, OPTIONS
    allow_headers=["*"],      # Libera todos os cabeçalhos HTTP
)

# Registra todas as rotas de usuários na aplicação
app.include_router(users_router)

# Inicia o servidor Uvicorn na porta 8080 aceitando localhost e 127.0.0.1
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=PORT, reload=True)
