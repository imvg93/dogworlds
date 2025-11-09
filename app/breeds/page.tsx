"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { dogBreeds } from "@/lib/dog-data"
import { Search, Filter, Heart, X } from "lucide-react"
import { useBreedFavorites } from "@/hooks/use-breed-favorites"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Extract unique categories, origins, and sizes from dog data
const categories = Array.from(new Set(dogBreeds.map((breed) => breed.category)))
const origins = Array.from(new Set(dogBreeds.map((breed) => breed.origin)))

// Helper function to determine size category based on weight
const getSizeCategory = (weight: string) => {
  const avgWeight = Number.parseInt(weight.split("-")[1] || weight.split("-")[0])
  if (avgWeight <= 20) return "Small"
  if (avgWeight <= 50) return "Medium"
  return "Large"
}

// Add size category to each breed
const breedsWithSize = dogBreeds.map((breed) => ({
  ...breed,
  sizeCategory: getSizeCategory(breed.weight),
}))

const sizes = ["Small", "Medium", "Large"]

export default function BreedsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredBreeds, setFilteredBreeds] = useState(breedsWithSize)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [activeOrigin, setActiveOrigin] = useState<string | null>(null)
  const [activeSize, setActiveSize] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const { favorites, toggleFavorite, isFavorite } = useBreedFavorites()
  const [isLoading, setIsLoading] = useState(true)

  // Apply filters and search
  useEffect(() => {
    let result = breedsWithSize

    // Apply search filter
    if (searchTerm) {
      result = result.filter(
        (breed) =>
          breed.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          breed.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Apply category filter
    if (activeCategory) {
      result = result.filter((breed) => breed.category === activeCategory)
    }

    // Apply origin filter
    if (activeOrigin) {
      result = result.filter((breed) => breed.origin === activeOrigin)
    }

    // Apply size filter
    if (activeSize) {
      result = result.filter((breed) => breed.sizeCategory === activeSize)
    }

    setFilteredBreeds(result)

    // Simulate loading for better UX
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [searchTerm, activeCategory, activeOrigin, activeSize])

  const clearFilters = () => {
    setSearchTerm("")
    setActiveCategory(null)
    setActiveOrigin(null)
    setActiveSize(null)
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <motion.section
          className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-950 dark:to-pink-950"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="container px-4 py-16 mx-auto md:py-24">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">All Dog Breeds</h1>
                <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed dark:text-gray-400">
                  Explore our comprehensive collection of dog breeds from around the world.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Search and Filter Section */}
        <section className="sticky top-16 z-10 py-4 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800">
          <div className="container px-4 mx-auto">
            <div className="flex flex-col space-y-4">
              <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0 md:space-x-4">
                <div className="relative w-full md:w-1/3">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="search"
                    placeholder="Search breeds..."
                    className="pl-10 w-full"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    className="flex items-center space-x-2"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                    {(activeCategory || activeOrigin || activeSize) && (
                      <Badge className="ml-2 bg-pink-600">
                        {[activeCategory, activeOrigin, activeSize].filter(Boolean).length}
                      </Badge>
                    )}
                  </Button>
                  {(activeCategory || activeOrigin || activeSize || searchTerm) && (
                    <Button variant="ghost" size="sm" onClick={clearFilters} className="text-gray-500">
                      <X className="h-4 w-4 mr-1" />
                      Clear
                    </Button>
                  )}
                </div>
              </div>

              {/* Expanded Filters */}
              <AnimatePresence>
                {showFilters && (
                  <motion.div
                    className="grid gap-4 md:grid-cols-3"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div>
                      <label className="text-sm font-medium mb-1 block">Category</label>
                      <Select value={activeCategory || ""} onValueChange={(value) => setActiveCategory(value || null)}>
                        <SelectTrigger>
                          <SelectValue placeholder="All Categories" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Categories</SelectItem>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">Origin</label>
                      <Select value={activeOrigin || ""} onValueChange={(value) => setActiveOrigin(value || null)}>
                        <SelectTrigger>
                          <SelectValue placeholder="All Origins" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Origins</SelectItem>
                          {origins.map((origin) => (
                            <SelectItem key={origin} value={origin}>
                              {origin}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">Size</label>
                      <Select value={activeSize || ""} onValueChange={(value) => setActiveSize(value || null)}>
                        <SelectTrigger>
                          <SelectValue placeholder="All Sizes" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Sizes</SelectItem>
                          {sizes.map((size) => (
                            <SelectItem key={size} value={size}>
                              {size}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Breeds Grid */}
        <section className="py-12 bg-gray-50 dark:bg-gray-900">
          <div className="container px-4 mx-auto">
            {isLoading ? (
              // Loading skeleton
              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow animate-pulse">
                    <div className="h-48 bg-gray-300 dark:bg-gray-700"></div>
                    <div className="p-4 space-y-3">
                      <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredBreeds.length > 0 ? (
              <motion.div
                className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                variants={container}
                initial="hidden"
                animate="show"
              >
                {filteredBreeds.map((breed) => (
                  <motion.div key={breed.id} variants={item} layout>
                    <Link href={`/breeds/${breed.id}`} className="block h-full">
                      <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-lg group">
                        <div className="relative aspect-[4/3]">
                          <Image
                            src={breed.image || "/placeholder.svg?height=300&width=400"}
                            alt={breed.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          {breed.category && (
                            <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                              {breed.category}
                            </div>
                          )}
                          <button
                            className="absolute top-2 right-2 p-1.5 bg-white/80 dark:bg-gray-800/80 rounded-full text-gray-700 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-all duration-300 opacity-0 group-hover:opacity-100 z-10"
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
                          {breed.origin && (
                            <p className="text-sm text-gray-500 dark:text-gray-400">Origin: {breed.origin}</p>
                          )}
                          <div className="flex items-center mt-2 space-x-2">
                            <Badge variant="outline" className="text-xs">
                              {breed.sizeCategory}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {breed.temperament.split(",")[0]}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                className="flex flex-col items-center justify-center py-12 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-16 h-16 mb-4 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center">
                  <Search className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold mb-2">No breeds found</h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-md">
                  We couldn't find any dog breeds matching your search criteria. Try adjusting your filters or search
                  term.
                </p>
                <Button variant="outline" className="mt-4" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </motion.div>
            )}

            {/* Favorites section - only show if there are favorites */}
            {favorites.length > 0 && (
              <motion.div
                className="mt-16"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-2xl font-bold mb-6">Your Favorite Breeds</h2>
                <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {dogBreeds
                    .filter((breed) => favorites.includes(breed.id))
                    .map((breed) => (
                      <motion.div
                        key={`fav-${breed.id}`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Link href={`/breeds/${breed.id}`} className="block h-full">
                          <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-lg border-pink-200 dark:border-pink-900 group">
                            <div className="relative aspect-[4/3]">
                              <Image
                                src={breed.image || "/placeholder.svg?height=300&width=400"}
                                alt={breed.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <div className="absolute top-0 right-0 p-2">
                                <Badge className="bg-pink-600">Favorite</Badge>
                              </div>
                              <button
                                className="absolute top-2 left-2 p-1.5 bg-white/80 dark:bg-gray-800/80 rounded-full text-pink-600 dark:text-pink-400 hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 z-10"
                                onClick={(e) => {
                                  e.preventDefault()
                                  toggleFavorite(breed.id)
                                }}
                              >
                                <Heart className="h-5 w-5 fill-pink-600 text-pink-600 dark:fill-pink-400 dark:text-pink-400" />
                              </button>
                            </div>
                            <CardContent className="p-4">
                              <h3 className="text-lg font-bold">{breed.name}</h3>
                              {breed.origin && (
                                <p className="text-sm text-gray-500 dark:text-gray-400">Origin: {breed.origin}</p>
                              )}
                            </CardContent>
                          </Card>
                        </Link>
                      </motion.div>
                    ))}
                </div>
              </motion.div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
