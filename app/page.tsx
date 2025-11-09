"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import TrendingBreeds from "@/components/trending-breeds"
import HeroAnimation from "@/components/hero-animation"
import { useInView } from "react-intersection-observer"
import Image from 'next/image'

export default function Home() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [featuresRef, featuresInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-pink-100 to-purple-100 dark:from-pink-950 dark:to-purple-950">
          <div className="container px-4 py-20 mx-auto md:py-32">
            <div className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
              <motion.div
                className="flex flex-col justify-center space-y-4"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="space-y-2">
                  <motion.h1
                    className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    Discover the World of <span className="text-pink-600 dark:text-pink-400">Dogs</span>
                  </motion.h1>
                  <motion.p
                    className="max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    Explore hundreds of dog breeds from around the world, learn about their care, and find your perfect
                    companion.
                  </motion.p>
                </div>
                <motion.div
                  className="flex flex-col gap-2 min-[400px]:flex-row"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <Link href="/breeds">
                    <Button
                      size="lg"
                      className="bg-pink-600 hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-600 transition-all duration-300 transform hover:scale-105"
                    >
                      Explore All Breeds
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/about">
                    <Button
                      size="lg"
                      variant="outline"
                      className="transition-all duration-300 transform hover:scale-105"
                    >
                      Learn About Dogs
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>
              <motion.div
                className="relative h-[400px] w-full"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <HeroAnimation />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Trending Breeds Section */}
        <section className="py-12 md:py-24 bg-white dark:bg-gray-950">
          <div className="container px-4 mx-auto">
            <motion.div
              ref={ref}
              className="flex flex-col items-center justify-center space-y-4 text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7 }}
            >
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Trending Dog Breeds</h2>
                <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  Discover the most popular dog breeds that are capturing hearts around the world.
                </p>
              </div>
            </motion.div>
            <div className="mt-12">
              <TrendingBreeds />
            </div>
            <motion.div
              className="flex justify-center mt-12"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <Link href="/breeds">
                <Button
                  size="lg"
                  className="bg-pink-600 hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-600 transition-all duration-300 transform hover:scale-105"
                >
                  View All Breeds
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 md:py-24 bg-gray-100 dark:bg-gray-900">
          <div className="container px-4 mx-auto">
            <motion.div
              ref={featuresRef}
              className="flex flex-col items-center justify-center space-y-4 text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7 }}
            >
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Everything You Need to Know
                </h2>
                <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  From care guides to breed information, we've got you covered.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="grid gap-6 mt-12 md:grid-cols-3"
              variants={container}
              initial="hidden"
              animate={featuresInView ? "show" : "hidden"}
            >
              <motion.div
                className="flex flex-col items-center p-6 space-y-4 text-center bg-white rounded-lg shadow-md dark:bg-gray-800 transition-all duration-300 hover:shadow-xl transform hover:-translate-y-2"
                variants={item}
              >
                <div className="p-3 bg-pink-100 rounded-full dark:bg-pink-900">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6 text-pink-600 dark:text-pink-400"
                  >
                    <path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.703 1.725 1.722 3.656 1 1.261-.472 1.96-1.45 2.344-2.5" />
                    <path d="M14.5 5.17c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.344-2.5" />
                    <path d="M8 14v.5" />
                    <path d="M16 14v.5" />
                    <path d="M11.25 16.25h1.5L12 17l-.75-.75Z" />
                    <path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444c0-1.061-.162-2.2-.493-3.309m-9.243-6.082A8.801 8.801 0 0 1 12 5c.78 0 1.5.108 2.161.306" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Breed Information</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Detailed profiles of hundreds of dog breeds from around the world.
                </p>
                <Link href="/breeds">
                  <Button variant="link" className="text-pink-600 dark:text-pink-400 group">
                    Explore Breeds
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </Link>
              </motion.div>
              <motion.div
                className="flex flex-col items-center p-6 space-y-4 text-center bg-white rounded-lg shadow-md dark:bg-gray-800 transition-all duration-300 hover:shadow-xl transform hover:-translate-y-2"
                variants={item}
              >
                <div className="p-3 bg-blue-100 rounded-full dark:bg-blue-900">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6 text-blue-600 dark:text-blue-400"
                  >
                    <path d="M19.5 12.572 12 17l-7.5-4.428V5.428L12 1l7.5 4.428v7.144Z" />
                    <path d="M12 17v6" />
                    <path d="m12 11-7.5-4.428" />
                    <path d="m12 11 7.5-4.428" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Care Guides</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Expert advice on feeding, grooming, training, and health care.
                </p>
                <Link href="/about">
                  <Button variant="link" className="text-blue-600 dark:text-blue-400 group">
                    Read Care Guides
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </Link>
              </motion.div>
              <motion.div
                className="flex flex-col items-center p-6 space-y-4 text-center bg-white rounded-lg shadow-md dark:bg-gray-800 transition-all duration-300 hover:shadow-xl transform hover:-translate-y-2"
                variants={item}
              >
                <div className="p-3 bg-purple-100 rounded-full dark:bg-purple-900">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6 text-purple-600 dark:text-purple-400"
                  >
                    <path d="M16 22h2c.5 0 1-.2 1.4-.6.4-.4.6-.9.6-1.4V7.5L14.5 2H6c-.5 0-1 .2-1.4.6C4.2 3 4 3.5 4 4v3" />
                    <polyline points="14 2 14 8 20 8" />
                    <circle cx="8" cy="16" r="6" />
                    <path d="M9.5 17.5 8 16.25V14" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Adoption Resources</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Find your perfect companion and learn about the adoption process.
                </p>
                <Link href="/contact">
                  <Button variant="link" className="text-purple-600 dark:text-purple-400 group">
                    Adoption Info
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}
