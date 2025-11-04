package com.pokedex.collection.repository;

import com.pokedex.collection.model.TrainerPokemon;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CollectionRepository extends JpaRepository<TrainerPokemon, Long> {
    
    // Find all pokemon for a specific trainer
    List<TrainerPokemon> findByTrainerId(Integer trainerId);
}