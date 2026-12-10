import os
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# Carrega as variáveis de ambiente do arquivo .env
load_dotenv()

# Lê as credenciais do banco de dados
DB_USER = os.getenv("DB_USERNAME", "root")
DB_PASS = os.getenv("DB_PASSWORD", "654321")
DB_HOST = os.getenv("DB_HOST", "127.0.0.1")
DB_PORT = os.getenv("DB_PORT", "3306")
DB_NAME = os.getenv("DB_DATABASE", "clkjava")

# String de conexão com o MySQL usando o driver PyMySQL
DATABASE_URL = f"mysql+pymysql://{DB_USER}:{DB_PASS}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

# Cria o motor do banco; pool_pre_ping testa se a conexão caiu antes de rodar queries
engine = create_engine(DATABASE_URL, pool_pre_ping=True)

# Fábrica de sessões para abrir e fechar transações a cada requisição
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Classe base para os models do banco de dados
Base = declarative_base()

def get_db():
    """Abre a conexão no início da rota e garante o fechamento ao final."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
