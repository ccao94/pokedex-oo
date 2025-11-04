package com.pokedex.catalog.controller;

import com.pokedex.catalog.model.Pokemon;
import com.pokedex.catalog.repository.PokemonRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController // This is a REST Controller
@RequestMapping("/api/v1/pokemon") // All URLs start with this
@CrossOrigin(origins = "http://localhost:5173") // Allow React (vite) to call us
public class PokemonController {

    @Autowired // Spring injects the repository for us
    private PokemonRepository pokemonRepository;

    // GET /api/v1/pokemon
    // Gets all pokemon (for the CollectionPage)
    @GetMapping
    public List<Pokemon> getAllPokemon() {
        return pokemonRepository.findAll();
    }

    // GET /api/v1/pokemon/pikachu
    // Gets one pokemon by name (for PokemonDetails page)
    @GetMapping("/{name}")
    public Pokemon getPokemonByName(@PathVariable String name) {
        return pokemonRepository.findByName(name);
    }

    // GET /api/v1/pokemon/search?q=pika
    // Searches for pokemon (for the Home page search bar)
    @GetMapping("/search")
    public List<Pokemon> searchPokemon(@RequestParam String q) {
        return pokemonRepository.findByNameContainingIgnoreCase(q);
    }

    // GET /api/v1/pokemon/id/25
    // This new endpoint finds a Pokemon by its number ID
    @GetMapping("/id/{id}")
    public Pokemon getPokemonById(@PathVariable Integer id) {
        // findById comes from JpaRepository, it returns an "Optional"
        // .orElse(null) returns the Pokemon if found, or null if not
        return pokemonRepository.findById(id).orElse(null);
    }
}