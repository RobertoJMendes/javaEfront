<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class UserController extends Controller
{
    // Define as colunas padrão que serão retornadas nas consultas (evita expor dados desnecessários)
    private array $userAttributes = ['id', 'name', 'email'];

    /**
     * LISTAR USUÁRIOS (COM PAGINAÇÃO)
     * Rota: GET /api/users?page=1
     */
    public function index(Request $request)
    {
        try {
            // Captura o parâmetro 'page' da URL; se não existir ou for menor que 1, assume 1
            $page = max(1, (int) $request->query('page', 1));
            $limit = 5; // Quantidade de registros por página

            // Conta o total de registros na tabela 'users'
            $total = User::count();
            
            // Calcula o número da última página (arredondando para cima). Mínimo de 1 página.
            $lastPage = $total > 0 ? (int) ceil($total / $limit) : 1;

            // Busca os usuários no banco aplicando ordenação, deslocamento (offset) e limite
            $users = User::select($this->userAttributes)
                ->orderBy('id', 'asc')
                ->offset(($page - 1) * $limit)
                ->limit($limit)
                ->get();

            // Retorna os dados e os metadados de paginação no mesmo formato do projeto original
            return response()->json([
                'users' => $users,
                'paginacao' => [
                    'path' => '/users',
                    'page' => $page,
                    'prev_page_url' => $page > 1 ? $page - 1 : false, // Página anterior ou false
                    'next_page_url' => $page < $lastPage ? $page + 1 : false, // Próxima página ou false
                    'lastPage' => $lastPage,
                    'total' => $total,
                ],
            ], 200);
        } catch (\Throwable $e) {
            // Registra o erro detalhado no arquivo storage/logs/laravel.log
            Log::error('Erro ao listar usuários: ' . $e->getMessage());
            return response()->json(['mensagem' => 'Erro interno ao buscar usuários.'], 500);
        }
    }

    /**
     * BUSCAR USUÁRIO POR ID
     * Rota: GET /api/users/{id}
     */
    public function show($id)
    {
        try {
            // Procura o usuário pelo ID selecionado apenas os atributos definidos
            $user = User::select($this->userAttributes)->find($id);

            // Se não encontrar nenhum registro, retorna status 404 (Not Found)
            if (!$user) {
                return response()->json(['mensagem' => 'Usuário não cadastrado!'], 404);
            }

            // Retorna os dados do usuário encontrado com status 200 (OK)
            return response()->json(['user' => $user], 200);
        } catch (\Throwable $e) {
            Log::error('Erro ao buscar usuário: ' . $e->getMessage());
            return response()->json(['mensagem' => 'Erro ao buscar usuário.'], 500);
        }
    }

    /**
     * CADASTRAR NOVO USUÁRIO
     * Rota: POST /api/users
     */
    public function store(Request $request)
    {
        try {
            // Sanitiza os dados recebidos: remove espaços extras e converte e-mail para minúsculas
            $cleanName = is_string($request->input('name')) ? trim($request->input('name')) : '';
            $cleanEmail = is_string($request->input('email')) ? strtolower(trim($request->input('email'))) : '';

            // Verifica se nome ou e-mail ficaram vazios após a limpeza
            if (!$cleanName || !$cleanEmail) {
                return response()->json(['mensagem' => 'Nome e e-mail são obrigatórios!'], 400);
            }

            // Verifica se já existe algum usuário cadastrado com esse e-mail
            if (User::where('email', $cleanEmail)->exists()) {
                return response()->json(['mensagem' => 'E-mail já cadastrado!'], 400);
            }

            // Cria e salva o novo registro no banco de dados
            $newUser = User::create([
                'name' => $cleanName,
                'email' => $cleanEmail,
            ]);

            // Retorna status 201 (Created) com a mensagem e os dados do usuário criado
            return response()->json([
                'mensagem' => 'Usuário cadastrado com sucesso!',
                'user' => [
                    'id' => $newUser->id,
                    'name' => $newUser->name,
                    'email' => $newUser->email,
                ],
            ], 201);
        } catch (\Throwable $e) {
            Log::error('Erro ao cadastrar usuário: ' . $e->getMessage());
            return response()->json(['mensagem' => 'Erro ao cadastrar usuário.'], 500);
        }
    }

    /**
     * EDITAR USUÁRIO EXISTENTE
     * Rota: PUT /api/users
     */
    public function update(Request $request)
    {
        try {
            // Extrai o ID e limpa os campos name e email enviados no corpo da requisição
            $id = $request->input('id');
            $cleanName = is_string($request->input('name')) ? trim($request->input('name')) : '';
            $cleanEmail = is_string($request->input('email')) ? strtolower(trim($request->input('email'))) : '';

            // Valida se o ID, nome e e-mail foram preenchidos corretamente
            if (!$id || !$cleanName || !$cleanEmail) {
                return response()->json(['mensagem' => 'Erro: Verifique os dados enviados!'], 400);
            }

            // Verifica se o e-mail informado já está sendo usado por OUTRO usuário (id diferente do atual)
            $emailEmUso = User::where('email', $cleanEmail)
                ->where('id', '!=', $id)
                ->exists();

            if ($emailEmUso) {
                return response()->json(['mensagem' => 'Este e-mail já pertence a outro usuário!'], 400);
            }

            // Atualiza o registro no banco e retorna a quantidade de linhas afetadas
            $updatedRows = User::where('id', $id)->update([
                'name' => $cleanName,
                'email' => $cleanEmail,
            ]);

            // Se nenhuma linha foi alterada, significa que o ID não existe no banco
            if ($updatedRows === 0) {
                return response()->json(['mensagem' => 'Usuário não encontrado para edição!'], 404);
            }

            return response()->json(['mensagem' => 'Usuário editado com sucesso!'], 200);
        } catch (\Throwable $e) {
            Log::error('Erro ao editar usuário: ' . $e->getMessage());
            return response()->json(['mensagem' => 'Erro ao editar usuário.'], 500);
        }
    }

    /**
     * EXCLUIR USUÁRIO
     * Rota: DELETE /api/users/{id}
     */
    public function destroy($id)
    {
        try {
            // Remove o usuário pelo ID e retorna o número de registros excluídos
            $deletedRows = User::destroy($id);

            // Se 0 registros foram excluídos, o usuário não existia
            if ($deletedRows === 0) {
                return response()->json(['mensagem' => 'Usuário não encontrado!'], 404);
            }

            return response()->json(['mensagem' => 'Usuário excluído com sucesso!'], 200);
        } catch (\Throwable $e) {
            Log::error('Erro ao excluir usuário: ' . $e->getMessage());
            return response()->json(['mensagem' => 'Erro ao excluir usuário.'], 500);
        }
    }
}
