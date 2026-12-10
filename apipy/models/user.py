from sqlalchemy import Column, Integer, String
from database.database import Base

class User(Base):
    """Mapeia a tabela 'users' existente no MySQL (sem colunas de timestamp)."""
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)  # Chave primária auto-incremento
    name = Column(String(255), nullable=False)                              # Nome obrigatório
    email = Column(String(255), unique=True, nullable=False)                # E-mail único e obrigatório
