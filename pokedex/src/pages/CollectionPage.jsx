import React, { useEffect, useState } from "react"
import PokemonCard from "../components/PokemonCard"
import Loading from "../components/Loading"
import { getMyCollection, getPokemonById } from "../api/pokemon"

export default function CollectionPage() {
  const [myCollection, setMyCollection] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadMyCollection() {
      setLoading(true);
      try {
        // 1. Get the list of IDs/nicknames from our collection service (:8081)
        const collectionList = await getMyCollection();
        // e.g., [{pokemonId: 25, nickname: "Pika"}]

        // 2. For each item, fetch the full details from our catalog service (:8080)
        const detailedCollection = await Promise.all(
          collectionList.map(async (item) => {
            const pokemonDetails = await getPokemonById(item.pokemonId);
            // 3. Combine details with nickname
            return { ...pokemonDetails, nickname: item.nickname };
          })
        );

        setMyCollection(detailedCollection);
      } catch (e) {
        console.error("Failed to load collection", e);
      } finally {
        setLoading(false);
      }
    }
    // Run the function
    loadMyCollection();
  }, []) // This effect runs once when the page loads

  if (loading) return <Loading />;

  return (
    <div className="p-6 relative min-h-screen" style={{ backgroundColor: "#4a565e" }}>
      <h1 className="text-4xl font-bold mb-4 text-yellow-400 drop-shadow-md">My Collection</h1>

      {/* Show a message if collection is empty */}
      {myCollection.length === 0 ? (
        <p className="text-white">Your collection is empty. Go catch some Pokémon!</p>
      ) : (
        // Otherwise, show the list of cards
        <div className="flex flex-wrap justify-center gap-6">
          {myCollection.map((p) => (
            <div key={p.id} className="text-center">
              {/* We pass the full pokemon object to the card */}
              <PokemonCard pokemon={p} compact />
              {/* And display the nickname underneath */}
              <p className="font-bold text-white capitalize mt-2">{p.nickname}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}