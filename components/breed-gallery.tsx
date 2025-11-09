"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react"
import { Button } from "@/components/ui/button"

// Generate placeholder gallery images for a breed
const generateGalleryImages = (breedId: string, breedName: string) => {
  return Array.from({ length: 6 }, (_, i) => ({
    id: `${breedId}-placeholder-${i + 1}`,
    src: `//placeholder.svg?height=${400 + i * 10}&width=${600 + i * 10}`,
    alt: `${breedName} - Placeholder Image ${i + 1}`,
  }))
}

interface BreedGalleryProps {
  breedId: string;
  breedName: string;
  galleryImages?: string[]; // Optional prop for specific gallery images
}

export default function BreedGallery({ breedId, breedName, galleryImages }: BreedGalleryProps) {
  const processedImages = 
    galleryImages && galleryImages.length > 0 
      ? galleryImages.map((src, index) => ({
          id: `${breedId}-gallery-${index + 1}`,
          src: src,
          alt: `${breedName} - Gallery Image ${index + 1}`,
        }))
      : generateGalleryImages(breedId, breedName);
      
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)

  const openLightbox = (imageId: string, index: number) => {
    setSelectedImage(imageId)
    setCurrentIndex(index)
    setIsZoomed(false)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
    setIsZoomed(false)
  }

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? processedImages.length - 1 : prevIndex - 1))
    setIsZoomed(false)
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === processedImages.length - 1 ? 0 : prevIndex + 1))
    setIsZoomed(false)
  }

  const toggleZoom = () => {
    setIsZoomed(!isZoomed)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") closeLightbox()
    if (e.key === "ArrowLeft") goToPrevious()
    if (e.key === "ArrowRight") goToNext()
    if (e.key === "z") toggleZoom()
  }

  return (
    <div className="space-y-6">
      <motion.div
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, staggerChildren: 0.1 }}
      >
        {processedImages.map((image, index) => (
          <motion.div
            key={image.id}
            whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="relative overflow-hidden rounded-lg cursor-pointer aspect-[4/3] group"
            onClick={() => openLightbox(image.id, index)}
          >
            <Image
              src={image.src || "/images/akita.jpg"}
              alt={image.alt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <ZoomIn className="w-8 h-8 text-white" />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
            onClick={closeLightbox}
            onKeyDown={handleKeyDown}
            tabIndex={0}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute z-10 text-white top-4 right-4"
              onClick={closeLightbox}
            >
              <X className="w-6 h-6" />
              <span className="sr-only">Close</span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute z-10 text-white transform -translate-y-1/2 left-4 top-1/2 hover:bg-white/10"
              onClick={(e) => {
                e.stopPropagation()
                goToPrevious()
              }}
            >
              <ChevronLeft className="w-8 h-8" />
              <span className="sr-only">Previous</span>
            </Button>

            <motion.div
              key={processedImages[currentIndex].id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className={`relative w-full h-full max-w-4xl max-h-[80vh] mx-4 cursor-zoom-in ${isZoomed ? "overflow-auto" : ""}`}
              onClick={(e) => {
                e.stopPropagation()
                toggleZoom()
              }}
            >
              <div className={`relative ${isZoomed ? "w-[200%] h-[200%]": "w-full h-full"}`}>
                <Image
                  src={processedImages[currentIndex].src || "/placeholder.svg"}
                  alt={processedImages[currentIndex].alt}
                  fill
                  className={`object-contain transition-all duration-300 ${isZoomed ? "object-cover" : "object-contain"}`}
                />
              </div>
            </motion.div>

            <Button
              variant="ghost"
              size="icon"
              className="absolute z-10 text-white transform -translate-y-1/2 right-4 top-1/2 hover:bg-white/10"
              onClick={(e) => {
                e.stopPropagation()
                goToNext()
              }}
            >
              <ChevronRight className="w-8 h-8" />
              <span className="sr-only">Next</span>
            </Button>

            <div className="absolute bottom-4 text-white text-center w-full">
              <p>
                {currentIndex + 1} / {processedImages.length}
              </p>
              <p className="text-xs mt-1 text-gray-300">Click image to zoom {isZoomed ? "out" : "in"}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
