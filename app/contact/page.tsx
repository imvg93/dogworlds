"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, MapPin, Send, Heart, CheckCircle, AlertCircle } from "lucide-react"

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus("submitting")

    // Simulate form submission
    setTimeout(() => {
      // For demo purposes, randomly succeed or fail
      const success = Math.random() > 0.2
      setFormStatus(success ? "success" : "error")

      if (success) {
        setFormState({
          name: "",
          email: "",
          subject: "",
          message: "",
        })
      }

      // Reset status after 3 seconds
      setTimeout(() => {
        setFormStatus("idle")
      }, 3000)
    }, 1500)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-purple-100 to-pink-100 dark:from-purple-950 dark:to-pink-950">
          <div className="container px-4 py-20 mx-auto md:py-32">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                  Get in <span className="text-purple-600 dark:text-purple-400">Touch</span>
                </h1>
                <p className="max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
                  Have questions about dogs or need assistance? We're here to help!
                </p>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <motion.div
            className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-400 rounded-full opacity-70 dark:opacity-50"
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
        </section>

        {/* Contact Form Section */}
        <section className="py-12 md:py-24 bg-white dark:bg-gray-950">
          <div className="container px-4 mx-auto">
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <h2 className="mb-6 text-3xl font-bold">Contact Us</h2>
                <p className="mb-8 text-gray-700 dark:text-gray-300">
                  Whether you have questions about dog breeds, care tips, or just want to say hello, we'd love to hear
                  from you. Fill out the form and we'll get back to you as soon as possible.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-purple-100 rounded-full dark:bg-purple-900">
                      <Mail className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Email</h3>
                      <p className="text-gray-700 dark:text-gray-300">info@dogworld.example</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-pink-100 rounded-full dark:bg-pink-900">
                      <Phone className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Phone</h3>
                      <p className="text-gray-700 dark:text-gray-300">(123) 456-7890</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-blue-100 rounded-full dark:bg-blue-900">
                      <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Location</h3>
                      <p className="text-gray-700 dark:text-gray-300">123 Paw Street, Dogtown, CA 90210</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10">
                  <h3 className="mb-4 text-xl font-bold">Follow Us</h3>
                  <div className="flex space-x-4">
                    <Link
                      href="#"
                      className="p-2 text-gray-700 transition-colors bg-gray-100 rounded-full hover:bg-purple-100 hover:text-purple-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-purple-900 dark:hover:text-purple-400"
                    >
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
                        className="w-5 h-5"
                      >
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                      </svg>
                      <span className="sr-only">Facebook</span>
                    </Link>
                    <Link
                      href="#"
                      className="p-2 text-gray-700 transition-colors bg-gray-100 rounded-full hover:bg-purple-100 hover:text-purple-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-purple-900 dark:hover:text-purple-400"
                    >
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
                        className="w-5 h-5"
                      >
                        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                      </svg>
                      <span className="sr-only">Twitter</span>
                    </Link>
                    <Link
                      href="#"
                      className="p-2 text-gray-700 transition-colors bg-gray-100 rounded-full hover:bg-purple-100 hover:text-purple-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-purple-900 dark:hover:text-purple-400"
                    >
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
                        className="w-5 h-5"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                      </svg>
                      <span className="sr-only">Instagram</span>
                    </Link>
                    <Link
                      href="#"
                      className="p-2 text-gray-700 transition-colors bg-gray-100 rounded-full hover:bg-purple-100 hover:text-purple-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-purple-900 dark:hover:text-purple-400"
                    >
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
                        className="w-5 h-5"
                      >
                        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                      </svg>
                      <span className="sr-only">YouTube</span>
                    </Link>
                  </div>
                </div>
              </div>

              <div>
                <Card>
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium">
                          Name
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formState.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          required
                          disabled={formStatus === "submitting"}
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium">
                          Email
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formState.email}
                          onChange={handleChange}
                          placeholder="Your email address"
                          required
                          disabled={formStatus === "submitting"}
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="subject" className="text-sm font-medium">
                          Subject
                        </label>
                        <Input
                          id="subject"
                          name="subject"
                          value={formState.subject}
                          onChange={handleChange}
                          placeholder="What's this about?"
                          required
                          disabled={formStatus === "submitting"}
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium">
                          Message
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formState.message}
                          onChange={handleChange}
                          placeholder="Your message"
                          rows={5}
                          required
                          disabled={formStatus === "submitting"}
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-purple-600 hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-600"
                        disabled={formStatus === "submitting"}
                      >
                        {formStatus === "submitting" ? (
                          <>
                            <svg
                              className="w-5 h-5 mr-2 animate-spin"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              ></circle>
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              ></path>
                            </svg>
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>

                      {formStatus === "success" && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-3 text-green-700 bg-green-100 rounded-md dark:bg-green-900 dark:text-green-300"
                        >
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-5 h-5" />
                            <span>Your message has been sent successfully!</span>
                          </div>
                        </motion.div>
                      )}

                      {formStatus === "error" && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-3 text-red-700 bg-red-100 rounded-md dark:bg-red-900 dark:text-red-300"
                        >
                          <div className="flex items-center space-x-2">
                            <AlertCircle className="w-5 h-5" />
                            <span>There was an error sending your message. Please try again.</span>
                          </div>
                        </motion.div>
                      )}
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Adoption CTA Section */}
        <section className="py-12 md:py-24 bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-950 dark:to-purple-950">
          <div className="container px-4 mx-auto">
            <div className="grid gap-10 md:grid-cols-2">
              <div className="relative overflow-hidden rounded-lg aspect-square md:aspect-[4/3]">
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt="Dog waiting for adoption"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-center space-y-6">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Considering Adoption?</h2>
                  <p className="text-gray-700 dark:text-gray-300">
                    Thousands of dogs are waiting for their forever homes. By adopting, you're not just getting a
                    pet—you're saving a life and gaining a loyal companion.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="p-1 bg-pink-100 rounded-full dark:bg-pink-900">
                      <Heart className="w-4 h-4 text-pink-600 dark:text-pink-400" />
                    </div>
                    <div>
                      <strong className="block">Give a Second Chance</strong>
                      <span className="text-gray-700 dark:text-gray-300">
                        Every dog deserves a loving home and the opportunity to thrive.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="p-1 bg-pink-100 rounded-full dark:bg-pink-900">
                      <Heart className="w-4 h-4 text-pink-600 dark:text-pink-400" />
                    </div>
                    <div>
                      <strong className="block">Find Your Perfect Match</strong>
                      <span className="text-gray-700 dark:text-gray-300">
                        Shelters have dogs of all ages, sizes, and personalities.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="p-1 bg-pink-100 rounded-full dark:bg-pink-900">
                      <Heart className="w-4 h-4 text-pink-600 dark:text-pink-400" />
                    </div>
                    <div>
                      <strong className="block">Save Money</strong>
                      <span className="text-gray-700 dark:text-gray-300">
                        Adoption fees are typically much lower than buying from a breeder.
                      </span>
                    </div>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-pink-600 hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-600"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Adopt Now
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
