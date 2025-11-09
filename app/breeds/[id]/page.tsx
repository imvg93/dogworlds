"use client"

import { useState, useEffect, use } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, Heart, Share2, MapPin, Award, Activity, Utensils, Scissors, DogIcon as DogBowl } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { dogBreeds } from "@/lib/dog-data"
import BreedGallery from "@/components/breed-gallery"
import RelatedBreeds from "@/components/related-breeds"
import { useBreedFavorites } from "@/hooks/use-breed-favorites"
import { toast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"

export default function BreedDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const { favorites, toggleFavorite, isFavorite } = useBreedFavorites()
  const [isLoading, setIsLoading] = useState(true)
  const unwrappedParams = use(params)

  // Find the breed by ID
  const breed = dogBreeds.find((b) => b.id === unwrappedParams.id) || {
    id: "unknown",
    name: "Unknown Breed",
    image: "/placeholder.svg?height=600&width=800",
    subImage: "/images/akita.jpg", // Default subImage for unknown or if not specified
    category: "Unknown",
    origin: "Unknown",
    temperament: "Unknown",
    lifespan: "Unknown",
    height: "Unknown",
    weight: "Unknown",
    description: "Information not available for this breed.",
    care: {
      exercise: "Information not available",
      grooming: "Information not available",
      nutrition: "Information not available",
      health: "Information not available",
      training: "Information not available",
    },
    funFacts: ["Information not available"],
  }

  useEffect(() => {
    // Simulate loading for better UX
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `${breed.name} - Dog World`,
          text: `Learn about the ${breed.name} dog breed`,
          url: window.location.href,
        })
        .catch((error) => console.log("Error sharing", error))
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      toast({
        title: "Link copied to clipboard",
        description: "You can now share this breed with others",
      })
    }
  }

  const handleFavoriteToggle = () => {
    toggleFavorite(breed.id)
    toast({
      title: isFavorite(breed.id) ? `${breed.name} removed from favorites` : `${breed.name} added to favorites`,
      description: isFavorite(breed.id) ? "You can add it back anytime" : "View all your favorites on the breeds page",
    })
  }

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <main className="flex-1">
          <section className="relative bg-gradient-to-b from-pink-100 to-purple-100 dark:from-pink-950 dark:to-purple-950">
            <div className="container px-4 py-12 mx-auto md:py-16">
              <div className="flex items-center mb-6 space-x-2">
                <div className="h-10 w-24 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
              </div>
              <div className="grid gap-8 md:grid-cols-2">
                <div className="relative overflow-hidden rounded-lg aspect-square md:aspect-[4/3] bg-gray-300 dark:bg-gray-700 animate-pulse"></div>
                <div className="flex flex-col justify-center space-y-6">
                  <div className="space-y-2">
                    <div className="h-8 w-3/4 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                    <div className="h-6 w-1/2 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-6 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                    ))}
                  </div>
                  <div className="h-20 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                  <div className="flex flex-wrap gap-3">
                    <div className="h-10 w-40 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                    <div className="h-10 w-32 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Breed Hero Section */}
        <motion.section
          className="relative bg-gradient-to-b from-pink-100 to-purple-100 dark:from-pink-950 dark:to-purple-950"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="container px-4 py-12 mx-auto md:py-16">
            <motion.div
              className="flex items-center mb-6 space-x-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Link href="/breeds">
                <Button variant="ghost" size="sm" className="gap-1 group">
                  <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                  Back to All Breeds
                </Button>
              </Link>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-2">
              <motion.div
                className="relative overflow-hidden rounded-lg aspect-square md:aspect-[4/3]"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <Image
                  src={breed.image || "/images/akita.jpg"}
                  alt={breed.name}
                  fill
                  className="object-cover"
                  priority
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                ></motion.div>
              </motion.div>

              <motion.div
                className="flex flex-col justify-center space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <motion.span
                      className="px-2 py-1 text-xs text-white rounded-full bg-pink-600 dark:bg-pink-700"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6, duration: 0.3 }}
                    >
                      {breed.category}
                    </motion.span>
                  </div>
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">{breed.name}</h1>
                </div>

                {/* Placeholder for breed sub-image */}
                <motion.div
                  className="relative w-full h-64 mt-4 overflow-hidden rounded-lg" // Adjust height as needed
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65, duration: 0.5 }} // Adjusted delay
                >
                  <Image
                    src={breed.subImage || "/images/labrador/labrador-1.jpg"} // Use dynamic subImage or fallback
                    alt={`${breed.name} sub-image`}
                    fill
                    className="object-cover"
                  />
                </motion.div>

                <motion.div
                  className="grid gap-4 sm:grid-cols-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                >
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                    <span>Origin: {breed.origin}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                    <span>Temperament: {breed.temperament.split(",")[0]}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Activity className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                    <span>Lifespan: {breed.lifespan}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <DogBowl className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                    <span>Weight: {breed.weight}</span>
                  </div>
                </motion.div>

                <motion.p
                  className="text-gray-700 dark:text-gray-300"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  {breed.description}
                </motion.p>

                <motion.div
                  className="flex flex-wrap gap-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 0.5 }}
                >
                  <Button
                    className={`gap-2 transition-all duration-300 ${
                      isFavorite(breed.id)
                        ? "bg-pink-700 hover:bg-pink-800 dark:bg-pink-800 dark:hover:bg-pink-700"
                        : "bg-pink-600 hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-600"
                    }`}
                    onClick={handleFavoriteToggle}
                  >
                    <Heart className={`w-4 h-4 ${isFavorite(breed.id) ? "fill-white" : ""}`} />
                    {isFavorite(breed.id) ? "Remove from Favorites" : "Add to Favorites"}
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={handleShare}>
                    <Share2 className="w-4 h-4" />
                    Share
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Breed Details Tabs */}
        <section className="py-12 bg-white dark:bg-gray-950">
          <div className="container px-4 mx-auto">
            <Tabs defaultValue="care" className="w-full">
              <TabsList className="grid w-full grid-cols-3 md:grid-cols-5 mb-8">
                <TabsTrigger value="care" className="transition-all duration-300">
                  Care Guide
                </TabsTrigger>
                <TabsTrigger value="gallery" className="transition-all duration-300">
                  Gallery
                </TabsTrigger>
                <TabsTrigger value="facts" className="transition-all duration-300">
                  Fun Facts
                </TabsTrigger>
                <TabsTrigger value="nutrition" className="transition-all duration-300">
                  Nutrition
                </TabsTrigger>
                <TabsTrigger value="training" className="transition-all duration-300">
                  Training
                </TabsTrigger>
              </TabsList>

              <AnimatePresence mode="wait">
                <TabsContent value="care" className="space-y-8">
                  <motion.div
                    className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card className="transition-all duration-300 hover:shadow-lg">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-blue-100 rounded-full dark:bg-blue-900">
                            <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <h3 className="text-xl font-bold">Exercise Needs</h3>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">{breed.care.exercise}</p>
                      </CardContent>
                    </Card>

                    <Card className="transition-all duration-300 hover:shadow-lg">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-pink-100 rounded-full dark:bg-pink-900">
                            <Scissors className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                          </div>
                          <h3 className="text-xl font-bold">Grooming</h3>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">{breed.care.grooming}</p>
                      </CardContent>
                    </Card>

                    <Card className="transition-all duration-300 hover:shadow-lg">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-purple-100 rounded-full dark:bg-purple-900">
                            <Utensils className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                          </div>
                          <h3 className="text-xl font-bold">Nutrition</h3>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">{breed.care.nutrition}</p>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    <Card className="transition-all duration-300 hover:shadow-lg">
                      <CardContent className="p-6 space-y-4">
                        <h3 className="text-xl font-bold">Health Considerations</h3>
                        <p className="text-gray-700 dark:text-gray-300">{breed.care.health}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </TabsContent>

                <TabsContent value="gallery">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <BreedGallery breedId={breed.id} breedName={breed.name} galleryImages={breed.galleryImages} />
                  </motion.div>
                </TabsContent>

                <TabsContent value="facts" className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h3 className="text-2xl font-bold">Fun Facts About {breed.name}</h3>
                    <ul className="space-y-4 mt-6">
                      {breed.funFacts.map((fact, index) => (
                        <motion.li
                          key={index}
                          className="flex items-start space-x-3"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1, duration: 0.5 }}
                        >
                          <div className="flex items-center justify-center flex-shrink-0 w-6 h-6 mt-1 bg-pink-100 rounded-full dark:bg-pink-900">
                            <span className="text-sm font-medium text-pink-600 dark:text-pink-400">{index + 1}</span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300">{fact}</p>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </TabsContent>

                <TabsContent value="nutrition" className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h3 className="text-2xl font-bold">Nutrition Guide for {breed.name}</h3>
                    <p className="text-gray-700 dark:text-gray-300 mt-4">{breed.care.nutrition}</p>
                    <div className="p-6 mt-6 bg-gray-100 rounded-lg dark:bg-gray-800">
                      <h4 className="mb-4 text-lg font-bold">Recommended Diet</h4>
                      <ul className="space-y-2">
                        <motion.li
                          className="flex items-center space-x-2"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1, duration: 0.5 }}
                        >
                          <div className="w-2 h-2 bg-pink-600 rounded-full dark:bg-pink-400"></div>
                          <span>High-quality protein sources like chicken, beef, or fish</span>
                        </motion.li>
                        <motion.li
                          className="flex items-center space-x-2"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2, duration: 0.5 }}
                        >
                          <div className="w-2 h-2 bg-pink-600 rounded-full dark:bg-pink-400"></div>
                          <span>Complex carbohydrates for energy</span>
                        </motion.li>
                        <motion.li
                          className="flex items-center space-x-2"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3, duration: 0.5 }}
                        >
                          <div className="w-2 h-2 bg-pink-600 rounded-full dark:bg-pink-400"></div>
                          <span>Healthy fats for coat health and energy</span>
                        </motion.li>
                        <motion.li
                          className="flex items-center space-x-2"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4, duration: 0.5 }}
                        >
                          <div className="w-2 h-2 bg-pink-600 rounded-full dark:bg-pink-400"></div>
                          <span>Vitamins and minerals for overall health</span>
                        </motion.li>
                        <motion.li
                          className="flex items-center space-x-2"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5, duration: 0.5 }}
                        >
                          <div className="w-2 h-2 bg-pink-600 rounded-full dark:bg-pink-400"></div>
                          <span>Fresh water available at all times</span>
                        </motion.li>
                      </ul>
                    </div>
                  </motion.div>
                </TabsContent>

                <TabsContent value="training" className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h3 className="text-2xl font-bold">Training Guide for {breed.name}</h3>
                    <p className="text-gray-700 dark:text-gray-300 mt-4">{breed.care.training}</p>
                    <div className="grid gap-6 mt-6 md:grid-cols-2">
                      <Card className="transition-all duration-300 hover:shadow-lg">
                        <CardContent className="p-6 space-y-4">
                          <h4 className="text-lg font-bold">Training Tips</h4>
                          <ul className="space-y-2">
                            <motion.li
                              className="flex items-start space-x-2"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.1, duration: 0.5 }}
                            >
                              <div className="w-2 h-2 mt-2 bg-pink-600 rounded-full dark:bg-pink-400"></div>
                              <span>Start training early for best results</span>
                            </motion.li>
                            <motion.li
                              className="flex items-start space-x-2"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.2, duration: 0.5 }}
                            >
                              <div className="w-2 h-2 mt-2 bg-pink-600 rounded-full dark:bg-pink-400"></div>
                              <span>Use positive reinforcement techniques</span>
                            </motion.li>
                            <motion.li
                              className="flex items-start space-x-2"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.3, duration: 0.5 }}
                            >
                              <div className="w-2 h-2 mt-2 bg-pink-600 rounded-full dark:bg-pink-400"></div>
                              <span>Be consistent with commands and expectations</span>
                            </motion.li>
                            <motion.li
                              className="flex items-start space-x-2"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.4, duration: 0.5 }}
                            >
                              <div className="w-2 h-2 mt-2 bg-pink-600 rounded-full dark:bg-pink-400"></div>
                              <span>Keep training sessions short and fun</span>
                            </motion.li>
                          </ul>
                        </CardContent>
                      </Card>
                      <Card className="transition-all duration-300 hover:shadow-lg">
                        <CardContent className="p-6 space-y-4">
                          <h4 className="text-lg font-bold">Common Challenges</h4>
                          <ul className="space-y-2">
                            <motion.li
                              className="flex items-start space-x-2"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.1, duration: 0.5 }}
                            >
                              <div className="w-2 h-2 mt-2 bg-pink-600 rounded-full dark:bg-pink-400"></div>
                              <span>Stubbornness can be overcome with patience</span>
                            </motion.li>
                            <motion.li
                              className="flex items-start space-x-2"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.2, duration: 0.5 }}
                            >
                              <div className="w-2 h-2 mt-2 bg-pink-600 rounded-full dark:bg-pink-400"></div>
                              <span>High energy levels require adequate exercise</span>
                            </motion.li>
                            <motion.li
                              className="flex items-start space-x-2"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.3, duration: 0.5 }}
                            >
                              <div className="w-2 h-2 mt-2 bg-pink-600 rounded-full dark:bg-pink-400"></div>
                              <span>Socialization is important for well-rounded behavior</span>
                            </motion.li>
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  </motion.div>
                </TabsContent>
              </AnimatePresence>
            </Tabs>
          </div>
        </section>

        {/* Related Breeds */}
        <section className="py-12 bg-gray-50 dark:bg-gray-900">
          <div className="container px-4 mx-auto">
            <motion.h2
              className="mb-8 text-2xl font-bold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Similar Breeds You Might Like
            </motion.h2>
            <RelatedBreeds currentBreedId={breed.id} category={breed.category} />
          </div>
        </section>
      </main>
    </div>
  )
}
