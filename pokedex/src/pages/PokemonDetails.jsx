import React, { useEffect, useState } from "react"
import { useParams, useNavigate, useLocation } from "react-router-dom"
import Loading from "../components/Loading"
import { getPokemonByName, addToCollection } from "../api/pokemon"

const typeIcons = {
  normal: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/1.png",
  fighting: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/2.png",
  flying: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/3.png",
  poison: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/4.png",
  ground: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/5.png",
  rock: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/6.png",
  bug: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/7.png",
  ghost: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/8.png",
  steel: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/9.png",
  fire: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/10.png",
  water: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/11.png",
  grass: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/12.png",
  electric: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/13.png",
  psychic: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/14.png",
  ice: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/15.png",
  dragon: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/16.png",
  dark: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/17.png",
  fairy: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/18.png",
}

export default function PokemonDetails() {
  const { name } = useParams()
  const nav = useNavigate()
  // const location = useLocation() 
  const [pokemon, setPokemon] = useState(null) 
  const [status, setStatus] = useState("loading") 

  useEffect(() => {
    async function load() {
      // Always fetch from our own backend
      setStatus("loading")
      try {
        // 1. Call our catalog-service API
        const p = await getPokemonByName(name)
        setPokemon(p)
        // 2. No more 'species' call needed!
        setStatus("done")
      } catch {
        setStatus("error")
      }
    }
    load()
  }, [name]) 

  async function handleAddToCollection() {
    const nickname = prompt("Give your pokemon a nickname:", pokemon.name)
    if (nickname) {
      try {
        // Call our collection-service API
        await addToCollection(pokemon.id, nickname)
        alert(`${nickname} was added to your collection!`)
      } catch (e) {
        alert("Failed to add to collection.")
      }
    }
  }

  if (status === "loading") return <Loading />
  if (status === "error" || !pokemon) return <div className="p-4 text-[#e5e7eb]">Pokémon not found.</div>

  const description = pokemon.description || "No description available."

  return (
    <div className="p-6 text-[#e5e7eb]">
      <button
        onClick={() => nav(-1)}
        className="px-3 py-1 border border-[#e5e7eb] rounded-lg mb-6 hover:bg-[#ffcb05]/20 text-[#ffcb05] transition"
      >
        ← Back
      </button>

      <button
        onClick={handleAddToCollection}
        className="px-3 py-1 bg-green-500 rounded-lg mb-6 ml-4 hover:bg-green-600 text-white transition"
      >
        Add to Collection
      </button>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div className={`rounded-full bg-gray-700/50 flex items-center justify-center w-96 h-96 mx-auto shadow-lg`}>
          <img
            src={pokemon.imageUrl}
            alt={pokemon.name}
            className="w-72 h-72 object-contain"
          />
        </div>

        <div>
          <h2 className="text-4xl font-bold capitalize mb-4 text-[#ffcb05] drop-shadow">
            {pokemon.name} <span className="text-[#cbd5e1]">#{pokemon.id}</span>
          </h2>

          <p className="mb-4 text-lg text-[#e5e7eb] italic">{description}</p>

          <div className="mb-4 flex gap-3 flex-wrap">
            {pokemon.types.map((typeName) => (
              <div key={typeName} className="flex items-center px-3 py-1 rounded-full bg-gray-700/50 text-sm shadow">
                <img src={typeIcons[typeName]} alt={typeName} className="w-15 h-4" />
              </div>
            ))}
          </div>

          <div className="space-y-2 mt-6">
            <p>
              <strong className="text-[#60a5fa]">Height:</strong> {pokemon.height} m
            </p>
            <p>
              <strong className="text-[#60a5fa]">Weight:</strong> {pokemon.weight} kg
            </p>
            <p>
              <strong className="text-[#60a5fa]">Abilities:</strong>{" "}
              {pokemon.abilities.join(", ")}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}