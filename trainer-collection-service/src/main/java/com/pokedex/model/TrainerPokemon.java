package com.pokedex.collection.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class TrainerPokemon {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO) // Auto-generate ID
    private Long id;

    private Integer trainerId; // We will just use '1'
    private Integer pokemonId; // The ID from the catalog (e.g., 25 for Pikachu)
    private String nickname;
    
    // We need a no-arg constructor for JPA
    public TrainerPokemon() {}

    // Getters and Setters 
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Integer getTrainerId() { return trainerId; }
    public void setTrainerId(Integer trainerId) { this.trainerId = trainerId; }
    public Integer getPokemonId() { return pokemonId; }
    public void setPokemonId(Integer pokemonId) { this.pokemonId = pokemonId; }
    public String getNickname() { return nickname; }
    public void setNickname(String nickname) { this.nickname = nickname; }
}