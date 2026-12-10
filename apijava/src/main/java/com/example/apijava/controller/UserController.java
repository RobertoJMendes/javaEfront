package com.example.apijava.controller;

import com.example.apijava.model.User;
import com.example.apijava.repository.UserRepository;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "*")
public class UserController {

    private static final Logger log = LoggerFactory.getLogger(UserController.class);
    private final UserRepository repository;

    public UserController(UserRepository repository) {
        this.repository = repository;
    }

    // ROTA: GET /users?page=1
    @GetMapping
    public ResponseEntity<Map<String, Object>> listarUsuarios(@RequestParam(defaultValue = "1") int page) {
        int currentPage = Math.max(1, page);
        int limit = 5;

        PageRequest pageable = PageRequest.of(currentPage - 1, limit, Sort.by("id").ascending());
        Page<User> userPage = repository.findAll(pageable);

        int lastPage = userPage.getTotalPages() > 0 ? userPage.getTotalPages() : 1;

        Map<String, Object> paginacao = new HashMap<>();
        paginacao.put("path", "/users");
        paginacao.put("page", currentPage);
        paginacao.put("prev_page_url", currentPage > 1 ? currentPage - 1 : false);
        paginacao.put("next_page_url", currentPage < lastPage ? currentPage + 1 : false);
        paginacao.put("lastPage", lastPage);
        paginacao.put("total", userPage.getTotalElements());

        Map<String, Object> response = new HashMap<>();
        response.put("users", userPage.getContent());
        response.put("paginacao", paginacao);

        log.info("GET /users?page={} -> Retornou {} usuários (Total no banco: {})",
                currentPage, userPage.getContent().size(), userPage.getTotalElements());

        return ResponseEntity.ok(response);
    }

    // ROTA: GET /users/{id}
    @GetMapping("/{id}")
    public ResponseEntity<?> buscarPorId(@PathVariable Long id) {
        Optional<User> user = repository.findById(id);

        if (user.isEmpty()) {
            log.warn("GET /users/{} -> Usuário não encontrado", id);
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("mensagem", "Usuário não cadastrado!"));
        }

        log.info("GET /users/{} -> Encontrado: [Nome: {}, Email: {}]",
                id, user.get().getName(), user.get().getEmail());

        return ResponseEntity.ok(Map.of("user", user.get()));
    }

    // ROTA: POST /users
    @PostMapping
    public ResponseEntity<?> cadastrar(@Valid @RequestBody User dados) {
        log.info("POST /users -> Dados recebidos: [Nome: {}, Email: {}]", dados.getName(), dados.getEmail());

        if (repository.existsByEmail(dados.getEmail())) {
            log.warn("POST /users -> Bloqueado: E-mail '{}' já cadastrado", dados.getEmail());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("mensagem", "E-mail já cadastrado!"));
        }

        User novoUsuario = repository.save(dados);
        log.info("POST /users -> Sucesso! Criado com ID: {}", novoUsuario.getId());

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "mensagem", "Usuário cadastrado com sucesso!",
                "user", novoUsuario
        ));
    }

    // ROTA: PUT /users
    @PutMapping
    public ResponseEntity<?> editar(@Valid @RequestBody User dados) {
        log.info("PUT /users -> Dados recebidos: [ID: {}, Nome: {}, Email: {}]",
                dados.getId(), dados.getName(), dados.getEmail());

        if (dados.getId() == null) {
            log.warn("PUT /users -> Erro: ID não informado no corpo da requisição");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("mensagem", "Erro: ID do usuário é obrigatório!"));
        }

        Optional<User> userExistente = repository.findById(dados.getId());
        if (userExistente.isEmpty()) {
            log.warn("PUT /users -> Usuário ID {} não encontrado para edição", dados.getId());
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("mensagem", "Usuário não encontrado para edição!"));
        }

        User user = userExistente.get();
        user.setName(dados.getName());
        user.setEmail(dados.getEmail());
        repository.save(user);

        log.info("PUT /users -> Usuário ID {} atualizado com sucesso", user.getId());
        return ResponseEntity.ok(Map.of("mensagem", "Usuário editado com sucesso!"));
    }

    // ROTA: DELETE /users/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluir(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            log.warn("DELETE /users/{} -> Usuário não encontrado", id);
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("mensagem", "Usuário não encontrado!"));
        }

        repository.deleteById(id);
        log.info("DELETE /users/{} -> Usuário excluído com sucesso", id);
        return ResponseEntity.ok(Map.of("mensagem", "Usuário excluído com sucesso!"));
    }
}
