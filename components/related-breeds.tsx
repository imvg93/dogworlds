"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { dogBreeds } from "@/lib/dog-data"
import { Badge } from "@/components/ui/badge"

export default function RelatedBreeds({
  currentBreedId,
  category,
}: {
  currentBreedId: string
  category: string
}) {
  const [relatedBreeds, setRelatedBreeds] = useState<typeof dogBreeds>([])

  useEffect(() => {
    // Filter breeds by category and exclude current breed
    const filtered = dogBreeds.filter((breed) => breed.category === category && breed.id !== currentBreedId).slice(0, 4) // Limit to 4 related breeds

    setRelatedBreeds(filtered)
  }, [currentBreedId, category])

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
      className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {relatedBreeds.length > 0 ? (
        relatedBreeds.map((breed) => (
          <motion.div key={breed.id} variants={item} whileHover={{ scale: 1.03 }} className="h-full">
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
                </div>
                <CardContent className="p-4">
                  <h3 className="text-lg font-bold">{breed.name}</h3>
                  {breed.origin && <p className="text-sm text-gray-500 dark:text-gray-400">Origin: {breed.origin}</p>}
                  <div className="flex items-center mt-2 space-x-2">
                    <Badge variant="outline" className="text-xs">
                      {breed.temperament.split(",")[0]}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))
      ) : (
        <div className="col-span-full text-center py-8">
          <p className="text-gray-500 dark:text-gray-400">No related breeds found.</p>
        </div>
      )}
    </motion.div>
  )
}
