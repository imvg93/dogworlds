"use client"

import { useState, useEffect } from "react"

export function useBreedFavorites() {
  const [favorites, setFavorites] = useState<string[]>([])

  // Load favorites from localStorage on mount
  useEffect(() => {
    const storedFavorites = localStorage.getItem("dogBreedFavorites")
    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites))
      } catch (error) {
        console.error("Failed to parse favorites from localStorage", error)
        setFavorites([])
      }
    }
  }, [])

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("dogBreedFavorites", JSON.stringify(favorites))
  }, [favorites])

  const toggleFavorite = (breedId: string) => {
    setFavorites((prevFavorites) => {
      if (prevFavorites.includes(breedId)) {
        return prevFavorites.filter((id) => id !== breedId)
      } else {
        return [...prevFavorites, breedId]
      }
    })
  }

  const isFavorite = (breedId: string) => {
    return favorites.includes(breedId)
  }

  return { favorites, toggleFavorite, isFavorite }
}
