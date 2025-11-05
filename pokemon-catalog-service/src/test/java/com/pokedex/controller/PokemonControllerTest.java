package com.pokedex.catalog.controller;

import com.pokedex.catalog.model.Pokemon;
import com.pokedex.catalog.repository.PokemonRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

// Import static methods for Mockito and MockMvc
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.hamcrest.Matchers.is;

// @WebMvcTest tells Spring to only test the Controller layer
@WebMvcTest(PokemonController.class)
public class PokemonControllerTest {

    @Autowired
    private MockMvc mockMvc; // This object simulates HTTP requests

    // We do this so we don't need a real database for our test.
    @MockBean
    private PokemonRepository pokemonRepository;

    @Test // This marks the method as a test case
    public void testGetPokemonByName() throws Exception {
        
        // 1. GIVEN (Setup)
        // Create a fake pokemon object
        Pokemon pikachu = new Pokemon();
        pikachu.setId(25);
        pikachu.setName("pikachu");

        // We say: "WHEN the fake repository's findByName method is called with 'pikachu',
        // THEN return our fake pikachu object."
        when(pokemonRepository.findByName("pikachu")).thenReturn(pikachu);

        // 2. WHEN (Action)
        // Simulate a GET request to our API endpoint
        mockMvc.perform(get("/api/v1/pokemon/pikachu"))

        // 3. THEN (Assert)
        // We expect...
        
        // ... an HTTP 200 OK status
        .andExpect(status().isOk())
        
        // ... and the returned JSON's 'name' field to be 'pikachu'
        .andExpect(jsonPath("$.name", is("pikachu")))
        
        // ... and the returned JSON's 'id' field to be 25
        .andExpect(jsonPath("$.id", is(25)));
    }
}