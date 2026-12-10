<?php

use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

// Mapeia cada verbo HTTP e URL para o método correspondente dentro do UserController
Route::get('/users', [UserController::class, 'index']);         // Lista usuários paginados
Route::get('/users/{id}', [UserController::class, 'show']);     // Busca 1 usuário pelo ID
Route::post('/users', [UserController::class, 'store']);        // Cadastra novo usuário
Route::put('/users', [UserController::class, 'update']);        // Atualiza dados do usuário
Route::delete('/users/{id}', [UserController::class, 'destroy']); // Deleta usuário pelo ID
