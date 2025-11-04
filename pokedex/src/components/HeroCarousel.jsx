import React, { useEffect, useRef, useState } from "react"
import PokemonCard from "./PokemonCard"
import { getAllPokemon } from "../api/pokemon"

export default function HeroCarousel() {
  const [pokemons, setPokemons] = useState([])
  const [offset, setOffset] = useState(0)
  const rafRef = useRef(null)
  const lastTimeRef = useRef(null)

  useEffect(() => {
    async function load() {
      try {
        const allPokemons = await getAllPokemon() // This gets our 151
        
        // Shuffle the array and take 20
        const shuffled = [...allPokemons].sort(() => Math.random() - 0.5)
        const random20 = shuffled.slice(0, 20)
        setPokemons(random20)
      } catch (err) {
        console.error(err)
      }
    }
    load()
  }, [])

  useEffect(() => {
    const speed = 40
    function step(time) {
      if (lastTimeRef.current != null) {
        const dt = time - lastTimeRef.current
        const dx = (speed * dt) / 1000
        setOffset((prev) => prev - dx)
      }
      lastTimeRef.current = time
      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      lastTimeRef.current = null
    }
  }, [])

  function scrollLeft() {
    setOffset((prev) => prev + 300)
  }

  function scrollRight() {
    setOffset((prev) => prev - 300)
  }

  const cardWidth = 224 + 24
  const totalWidth = pokemons.length * cardWidth || 1
  const translateX = offset % totalWidth

  return (
    <div className="relative w-full h-[520px] rounded-2xl overflow-hidden flex items-center bg-transparent">
      <div className="w-full h-full overflow-hidden relative">
        <div
          className="flex gap-6 items-center absolute top-0 left-0 h-full"
          style={{
            transform: `translateX(${translateX}px)`,
            width: totalWidth * 2,
            transition: "transform 0.3s linear",
          }}
        >
          {}
          {[...pokemons, ...pokemons].map((p, idx) => (
            <div key={idx + "-" + p.name} className="flex-shrink-0 w-56">
              {/* We pass the *full* pokemon object from our backend */}
              <PokemonCard pokemon={p} />
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={scrollLeft}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-gray-500/30 hover:bg-gray-500/60 text-white px-4 py-6 z-50 rounded-full"
      >
        ◀
      </button>
      <button
        type="button"
        onClick={scrollRight}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-gray-500/30 hover:bg-gray-500/60 text-white px-4 py-6 z-50 rounded-full"
      >
        ▶
      </button>
    </div>
  )
}