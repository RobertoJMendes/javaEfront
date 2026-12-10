<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Caminhos (Rotas) que aceitarão requisições externas
    |--------------------------------------------------------------------------
    | Por padrão já libera tudo que começa com 'api/'.
    */
    'paths' => ['*'],

    /*
    |--------------------------------------------------------------------------
    | Métodos HTTP permitidos (GET, POST, PUT, DELETE, etc.)
    |--------------------------------------------------------------------------
    | O asterisco '*' libera todos os métodos.
    */
    'allowed_methods' => ['*'],

    /*
    |--------------------------------------------------------------------------
    | Origens (URLs do Front-end) permitidas
    |--------------------------------------------------------------------------
    | Em desenvolvimento, '*' libera qualquer porta (React, Vue, Angular, etc.).
    | Em produção, substitua pelo domínio real (ex: ['https://meusite.com.br']).
    */
    'allowed_origins' => ['*'],

    'allowed_origins_patterns' => [],

    /*
    |--------------------------------------------------------------------------
    | Cabeçalhos (Headers) permitidos
    |--------------------------------------------------------------------------
    | Libera cabeçalhos como Content-Type, Authorization, Accept, etc.
    */
    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    /*
    |--------------------------------------------------------------------------
    | Suporte a Credenciais / Cookies
    |--------------------------------------------------------------------------
    | Mantenha 'false' se usar '*' em allowed_origins.
    | Mude para 'true' apenas se usar autenticação via cookies/sessão e
    | especificar a URL exata do front-end em 'allowed_origins'.
    */
    'supports_credentials' => false,

];
