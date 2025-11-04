package com.pokedex.catalog.util;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.pokedex.catalog.model.Pokemon;
import com.pokedex.catalog.repository.PokemonRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;

@Component // This class will be run by Spring
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private PokemonRepository pokemonRepository;

    @Override
    public void run(String... args) throws Exception {
        // Only run if database is empty
        if (pokemonRepository.count() == 0) {
            System.out.println("--- Populating database from PokeAPI... ---");
            
            // We use RestTemplate (from your TP) to call the external API
            RestTemplate restTemplate = new RestTemplate();
            ObjectMapper mapper = new ObjectMapper();

            // Fetch the first 151 pokemon (for demo)
            // You can change 151 to 1000, but startup will be slow
            String listUrl = "https://pokeapi.co/api/v2/pokemon?limit=151";
            String listResponse = restTemplate.getForObject(listUrl, String.class);
            JsonNode listRoot = mapper.readTree(listResponse);

            for (JsonNode p : listRoot.path("results")) {
                String detailUrl = p.path("url").asText();
                String detailResponse = restTemplate.getForObject(detailUrl, String.class);
                JsonNode root = mapper.readTree(detailResponse);
                
                // This is simple data extraction. Not perfect, but good for a project.
                
                Pokemon pokemon = new Pokemon();
                pokemon.setId(root.path("id").asInt());
                pokemon.setName(root.path("name").asText());
                pokemon.setHeight(root.path("height").asDouble() / 10.0);
                pokemon.setWeight(root.path("weight").asDouble() / 10.0);
                pokemon.setImageUrl(root.path("sprites").path("other").path("official-artwork").path("front_default").asText());

                List<String> types = new ArrayList<>();
                root.path("types").forEach(t -> types.add(t.path("type").path("name").asText()));
                pokemon.setTypes(types);
                
                List<String> abilities = new ArrayList<>();
                root.path("abilities").forEach(a -> abilities.add(a.path("ability").path("name").asText()));
                pokemon.setAbilities(abilities);

                // Fetch species data for description
                String speciesUrl = root.path("species").path("url").asText();
                String speciesResponse = restTemplate.getForObject(speciesUrl, String.class);
                JsonNode speciesRoot = mapper.readTree(speciesResponse);
                
                String description = "No description found.";
                for (JsonNode flavor : speciesRoot.path("flavor_text_entries")) {
                    if (flavor.path("language").path("name").asText().equals("en")) {
                        description = flavor.path("flavor_text").asText().replace("\n", " ").replace("\f", " ");
                        break;
                    }
                }
                pokemon.setDescription(description);

                pokemonRepository.save(pokemon); // Save to our H2 database
            }
            System.out.println("--- Database population complete! ---");
        }
    }
}