package com.pokedex.collection.controller;

import com.pokedex.collection.model.TrainerPokemon;
import com.pokedex.collection.repository.CollectionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/collection")
@CrossOrigin(origins = "http://localhost:5173") // Allow React to call us
public class CollectionController {

    @Autowired
    private CollectionRepository collectionRepository;
    
    // This is the server-side composition (aggregation)
    // We will just return the list of IDs.
    
    // GET /api/v1/collection/1
    // Gets the collection for trainer '1'
    @GetMapping("/{trainerId}")
    public List<TrainerPokemon> getCollection(@PathVariable Integer trainerId) {
        return collectionRepository.findByTrainerId(trainerId);
    }

    // POST /api/v1/collection/1
    // Adds a pokemon to trainer '1' collection
    @PostMapping("/{trainerId}")
    @ResponseStatus(HttpStatus.CREATED)
    public TrainerPokemon addPokemon(@PathVariable Integer trainerId, @RequestBody TrainerPokemon pokemon) {
        pokemon.setTrainerId(trainerId);
        // In a real app, we'd check if pokemonId exists
        return collectionRepository.save(pokemon);
    }
}