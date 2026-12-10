package com.example.apijava.repository;

import com.example.apijava.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

// Ao estender JpaRepository<User, Long>, o Spring entrega prontos os métodos:
// findAll() (listar), findById() (buscar um), save() (criar/editar) e deleteById() (excluir)
public interface UserRepository extends JpaRepository<User, Long> {
    
    // Método customizado: o Spring lê o nome "existsByEmail" e cria automaticamente o SQL:
    // SELECT COUNT(*) > 0 FROM users WHERE email = ?
    boolean existsByEmail(String email);
}
