from typing import Optional
from pydantic import BaseModel

class UserCreateSchema(BaseModel):
    """Valida os dados JSON enviados pelo front-end no cadastro (POST /users)."""
    name: Optional[str] = ""
    email: Optional[str] = ""

class UserUpdateSchema(BaseModel):
    """Valida os dados JSON enviados pelo front-end na edição (PUT /users)."""
    id: Optional[int] = None
    name: Optional[str] = ""
    email: Optional[str] = ""
