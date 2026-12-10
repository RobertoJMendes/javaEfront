050526 - Front remodelado com custom hook individual!
101226 - Melhorias Front!
Vamos aplicar todas essas melhorias de uma vez nos três fluxos (Cadastro, Edição e Listagem).
Abaixo estão os códigos completos e atualizados. O comportamento fica super fluido:
• Bloqueio de duplo clique (loading): Enquanto a API processa, os botões ficam desabilitados e exibem "Salvando..." / "Excluindo...".
• Redirecionamento automático (useNavigate): Ao cadastrar ou editar com sucesso, o usuário vê a confirmação na tela por 1,2 segundo e é levado automaticamente para /listar.
• Auto-dismiss (3 segundos): As mensagens de alerta/exclusão na listagem somem sozinhas após 3 segundos.

composer create-project laravel/laravel .
