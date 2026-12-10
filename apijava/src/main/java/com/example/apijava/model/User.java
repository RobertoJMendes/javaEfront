package com.example.apijava.model; // Define em qual pasta/pacote este arquivo está

import jakarta.persistence.*; // Importa as anotações para mapear o banco de dados
import jakarta.validation.constraints.Email; // Importa a validação de formato de e-mail
import jakarta.validation.constraints.NotBlank; // Importa a validação de campo vazio

@Entity // Indica ao Spring que esta classe representa uma tabela no banco (como o Model do Sequelize)
@Table(name = "users") // Define o nome exato da tabela no banco de dados
public class User {

    @Id // Define este atributo como a chave primária (Primary Key)
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Configura o auto-incremento (AUTO_INCREMENT)
    private Long id;

    @NotBlank(message = "O nome é obrigatório") // Valida se o texto não é nulo e não tem apenas espaços em branco
    private String name;

    @NotBlank(message = "O e-mail é obrigatório") // Garante que o e-mail seja enviado
    @Email(message = "Formato de e-mail inválido") // Valida se o texto tem formato válido (ex: texto@dominio.com)
    @Column(unique = true) // Cria uma restrição UNIQUE no banco para não permitir e-mails duplicados
    private String email;

    // Getters e Setters: métodos obrigatórios no Java para ler e alterar os valores privados acima
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
}
