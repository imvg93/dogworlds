"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"

const dogImages = [
  { src: "/placeholder.svg?height=400&width=400", alt: "Golden Retriever" },
  { src: "/placeholder.svg?height=400&width=400", alt: "Labrador Retriever" },
  { src: "/placeholder.svg?height=400&width=400", alt: "German Shepherd" },
  { src: "/placeholder.svg?height=400&width=400", alt: "Beagle" },
  { src: "/placeholder.svg?height=400&width=400", alt: "Poodle" },
]

export default function HeroAnimation() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % dogImages.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full h-full">
      {dogImages.map((image, index) => (
        <motion.div
          key={index}
          className="absolute inset-0 rounded-lg overflow-hidden"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: index === currentIndex ? 1 : 0,
            scale: index === currentIndex ? 1 : 0.8,
            zIndex: index === currentIndex ? 10 : 0,
          }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          <Image
            src={image.src || "/placeholder.svg"}
            alt={image.alt}
            fill
            className="object-cover rounded-lg"
            priority={index === 0}
          />
        </motion.div>
      ))}

      <motion.div
        className="absolute -bottom-10 -right-10 w-40 h-40 bg-yellow-400 rounded-full opacity-70 dark:opacity-50"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
        }}
      />

      <motion.div
        className="absolute -top-10 -left-10 w-32 h-32 bg-pink-400 rounded-full opacity-70 dark:opacity-50"
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -10, 0],
        }}
        transition={{
          duration: 7,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
          delay: 1,
        }}
      />
    </div>
  )
}
