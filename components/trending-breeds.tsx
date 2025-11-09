"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { dogBreeds } from "@/lib/dog-data"
import { Badge } from "@/components/ui/badge"
import { useBreedFavorites } from "@/hooks/use-breed-favorites"
import { Heart } from "lucide-react"

// Get 8 random breeds for trending section
const getRandomBreeds = (count: number) => {
  const shuffled = [...dogBreeds].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

export default function TrendingBreeds() {
  const [trendingBreeds, setTrendingBreeds] = useState<typeof dogBreeds>([])
  const [visibleBreeds, setVisibleBreeds] = useState<typeof dogBreeds>([])
  const [isGrid, setIsGrid] = useState(true)
  const { isFavorite, toggleFavorite } = useBreedFavorites()

  useEffect(() => {
    setTrendingBreeds(getRandomBreeds(8))
  }, [])

  useEffect(() => {
    const handleResize = () => {
      setIsGrid(window.innerWidth >= 768)
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    if (!isGrid) {
      let currentIndex = 0
      const interval = setInterval(() => {
        currentIndex = (currentIndex + 1) % trendingBreeds.length
        setVisibleBreeds([trendingBreeds[currentIndex]])
      }, 3000)

      return () => clearInterval(interval)
    } else {
      setVisibleBreeds(trendingBreeds)
    }
  }, [isGrid, trendingBreeds])

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <motion.div
      className={`grid gap-6 ${isGrid ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" : "grid-cols-1"}`}
      variants={container}
      initial="hidden"
      animate="show"
    >
      {visibleBreeds.map((breed) => (
        <motion.div key={breed.id} variants={item} whileHover={{ scale: 1.03 }} className="h-full">
          <Link href={`/breeds/${breed.id}`} className="block h-full">
            <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-lg group">
              <div className="relative aspect-[4/3]">
                <Image
                  src={breed.image || "/placeholder.svg"}
                  alt={breed.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-2 right-2 bg-pink-600 text-white text-xs px-2 py-1 rounded-full">
                  Trending
                </div>
                <button
                  className="absolute top-2 left-2 p-1.5 bg-white/80 dark:bg-gray-800/80 rounded-full text-gray-700 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-all duration-300 opacity-0 group-hover:opacity-100 z-10"
                  onClick={(e) => {
                    e.preventDefault()
                    toggleFavorite(breed.id)
                  }}
                >
                  <Heart
                    className={`h-5 w-5 ${isFavorite(breed.id) ? "fill-pink-600 text-pink-600 dark:fill-pink-400 dark:text-pink-400" : ""}`}
                  />
                </button>
              </div>
              <CardContent className="p-4">
                <h3 className="text-lg font-bold">{breed.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{breed.category}</p>
                <div className="flex items-center mt-2 space-x-2">
                  <Badge variant="outline" className="text-xs">
                    {breed.origin}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  )
}
