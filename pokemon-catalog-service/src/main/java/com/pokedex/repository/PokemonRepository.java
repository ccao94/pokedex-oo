package com.pokedex.catalog.repository;

import com.pokedex.catalog.model.Pokemon;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository // Tells Spring this is a Repository
public interface PokemonRepository extends JpaRepository<Pokemon, Integer> {

    // Spring Data JPA automatically creates this method
    Pokemon findByName(String name);

    // Find all pokemon where name contains the query
    List<Pokemon> findByNameContainingIgnoreCase(String query);
}