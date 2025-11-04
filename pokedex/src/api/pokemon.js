// Our new backend URLs
const CATALOG_URL = "http://localhost:8080/api/v1/pokemon";
const COLLECTION_URL = "http://localhost:8081/api/v1/collection";

// Helper function
async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    console.error("Network error");
    return { error: "Network error" };
  }
  return res.json();
}

// Search for pokemon (used by Home.jsx)
export async function searchPokemon(query) {
  // Our backend now does the search!
  return fetchJson(`${CATALOG_URL}/search?q=${query}`);
}

// Get one pokemon by name (used by PokemonDetails.jsx)
export async function getPokemonByName(name) {
  return fetchJson(`${CATALOG_URL}/${name}`);
}

// Get all pokemon (used by CollectionPage.jsx for now)
export async function getAllPokemon() {
  return fetchJson(CATALOG_URL);
}

// Get one pokemon by ID (new function)
export async function getPokemonById(id) {
  // Calls our new backend endpoint
  return fetchJson(`${CATALOG_URL}/id/${id}`);
}

// Get the user's collection (list of IDs)
export async function getMyCollection() {
  const trainerId = 1; // Hardcoded for this project
  return fetchJson(`${COLLECTION_URL}/${trainerId}`);
}

// Add a pokemon to the user's collection
export async function addToCollection(pokemonId, nickname) {
  const trainerId = 1;
  const res = await fetch(`${COLLECTION_URL}/${trainerId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      pokemonId: pokemonId,
      nickname: nickname
    }),
  });
  return res.json();
}