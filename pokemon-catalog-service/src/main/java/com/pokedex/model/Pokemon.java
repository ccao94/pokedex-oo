package com.pokedex.catalog.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection; // For lists
import java.util.List;

@Entity // Tells JPA this is a table
public class Pokemon {

    @Id // Primary key
    private Integer id;

    private String name;
    private double height;
    private double weight;
    private String imageUrl;
    
    // We store simple lists as ElementCollections
    @ElementCollection
    private List<String> types;
    
    @ElementCollection
    private List<String> abilities;

    @Column(length = 1000) // Allow for long text
    private String description;

    // We need a no-arg constructor for JPA
    public Pokemon() {}

    // Getters and Setters
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public double getHeight() { return height; }
    public void setHeight(double height) { this.height = height; }
    public double getWeight() { return weight; }
    public void setWeight(double weight) { this.weight = weight; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public List<String> getTypes() { return types; }
    public void setTypes(List<String> types) { this.types = types; }
    public List<String> getAbilities() { return abilities; }
    public void setAbilities(List<String> abilities) { this.abilities = abilities; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}