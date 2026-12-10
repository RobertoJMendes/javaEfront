import math
from fastapi import APIRouter, Depends, Query
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session

# Importa a sessão do banco, o modelo da tabela e os esquemas de validação
from database.database import get_db
from models.user import User
from schemas.user import UserCreateSchema, UserUpdateSchema

# Agrupador de rotas (equivalente ao express.Router() no Node.js)
router = APIRouter()

# 1. LISTAR USUÁRIOS (COM PAGINAÇÃO) -> GET /users?page=1
@router.get("/users")
def listar_usuarios(page: int = Query(1), db: Session = Depends(get_db)):
    try:
        current_page = max(1, page)  # Garante que a página mínima seja 1
        limit = 5                    # Limite fixo de 5 registros por página

        total = db.query(User).count()
        last_page = math.ceil(total / limit) if total > 0 else 1

        # Busca os usuários ordenados por ID aplicando deslocamento e limite
        users_db = (
            db.query(User)
            .order_by(User.id.asc())
            .offset((current_page - 1) * limit)
            .limit(limit)
            .all()
        )

        # Formata os registros retornando apenas id, name e email
        users_list = [{"id": u.id, "name": u.name, "email": u.email} for u in users_db]

        return JSONResponse(
            status_code=200,
            content={
                "users": users_list,
                "paginacao": {
                    "path": "/users",
                    "page": current_page,
                    "prev_page_url": current_page - 1 if current_page > 1 else False,
                    "next_page_url": current_page + 1 if current_page < last_page else False,
                    "lastPage": last_page,
                    "total": total,
                },
            },
        )
    except Exception as e:
        print("Erro ao listar usuários:", e)
        return JSONResponse(status_code=500, content={"mensagem": "Erro interno ao buscar usuários."})

# 2. BUSCAR USUÁRIO POR ID -> GET /users/{id}
@router.get("/users/{user_id}")
def buscar_usuario(user_id: int, db: Session = Depends(get_db)):
    try:
        user = db.query(User).filter(User.id == user_id).first()

        if not user:
            return JSONResponse(status_code=404, content={"mensagem": "Usuário não cadastrado!"})

        return JSONResponse(
            status_code=200,
            content={"user": {"id": user.id, "name": user.name, "email": user.email}},
        )
    except Exception as e:
        print("Erro ao buscar usuário:", e)
        return JSONResponse(status_code=500, content={"mensagem": "Erro ao buscar usuário."})

# 3. CADASTRAR USUÁRIO -> POST /users
@router.post("/users")
def cadastrar_usuario(dados: UserCreateSchema, db: Session = Depends(get_db)):
    try:
        # Remove espaços extras e converte e-mail para minúsculas
        clean_name = dados.name.strip() if isinstance(dados.name, str) else ""
        clean_email = dados.email.strip().lower() if isinstance(dados.email, str) else ""

        if not clean_name or not clean_email:
            return JSONResponse(status_code=400, content={"mensagem": "Nome e e-mail são obrigatórios!"})

        # Verifica se o e-mail já está cadastrado
        email_existe = db.query(User).filter(User.email == clean_email).first()
        if email_existe:
            return JSONResponse(status_code=400, content={"mensagem": "E-mail já cadastrado!"})

        # Cria e salva o novo usuário no MySQL
        novo_usuario = User(name=clean_name, email=clean_email)
        db.add(novo_usuario)
        db.commit()
        db.refresh(novo_usuario)

        return JSONResponse(
            status_code=201,
            content={
                "mensagem": "Usuário cadastrado com sucesso!",
                "user": {
                    "id": novo_usuario.id,
                    "name": novo_usuario.name,
                    "email": novo_usuario.email,
                },
            },
        )
    except Exception as e:
        db.rollback()
        print("Erro ao cadastrar usuário:", e)
        return JSONResponse(status_code=500, content={"mensagem": "Erro ao cadastrar usuário."})

# 4. EDITAR USUÁRIO -> PUT /users
@router.put("/users")
def editar_usuario(dados: UserUpdateSchema, db: Session = Depends(get_db)):
    try:
        clean_name = dados.name.strip() if isinstance(dados.name, str) else ""
        clean_email = dados.email.strip().lower() if isinstance(dados.email, str) else ""

        if not dados.id or not clean_name or not clean_email:
            return JSONResponse(status_code=400, content={"mensagem": "Erro: Verifique os dados enviados!"})

        # Verifica se o e-mail já pertence a outro usuário (ID diferente)
        email_em_uso = (
            db.query(User)
            .filter(User.email == clean_email, User.id != dados.id)
            .first()
        )
        if email_em_uso:
            return JSONResponse(status_code=400, content={"mensagem": "Este e-mail já pertence a outro usuário!"})

        usuario = db.query(User).filter(User.id == dados.id).first()
        if not usuario:
            return JSONResponse(status_code=404, content={"mensagem": "Usuário não encontrado para edição!"})

        # Atualiza os campos e salva no banco
        usuario.name = clean_name
        usuario.email = clean_email
        db.commit()

        return JSONResponse(status_code=200, content={"mensagem": "Usuário editado com sucesso!"})
    except Exception as e:
        db.rollback()
        print("Erro ao editar usuário:", e)
        return JSONResponse(status_code=500, content={"mensagem": "Erro ao editar usuário."})

# 5. EXCLUIR USUÁRIO -> DELETE /users/{id}
@router.delete("/users/{user_id}")
def excluir_usuario(user_id: int, db: Session = Depends(get_db)):
    try:
        usuario = db.query(User).filter(User.id == user_id).first()
        if not usuario:
            return JSONResponse(status_code=404, content={"mensagem": "Usuário não encontrado!"})

        db.delete(usuario)
        db.commit()

        return JSONResponse(status_code=200, content={"mensagem": "Usuário excluído com sucesso!"})
    except Exception as e:
        db.rollback()
        print("Erro ao excluir usuário:", e)
        return JSONResponse(status_code=500, content={"mensagem": "Erro ao excluir usuário."})
