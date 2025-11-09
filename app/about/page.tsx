import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight, DogIcon as DogBowl, Scissors, Activity, Stethoscope, Brain } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-blue-100 to-purple-100 dark:from-blue-950 dark:to-purple-950">
          <div className="container px-4 py-20 mx-auto md:py-32">
            <div className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                    All About <span className="text-blue-600 dark:text-blue-400">Dogs</span>
                  </h1>
                  <p className="max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
                    Learn everything you need to know about caring for your canine companion, from nutrition to training
                    and health care.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link href="#care-guide">
                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600">
                      Care Guide
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button size="lg" variant="outline">
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative h-[400px] w-full">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="Happy dog with owner"
                  fill
                  className="object-cover rounded-lg"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-lg"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Care Guide Tabs */}
        <section id="care-guide" className="py-12 md:py-24 bg-white dark:bg-gray-950">
          <div className="container px-4 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Dog Care Guide</h2>
                <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  Everything you need to know to keep your dog healthy and happy.
                </p>
              </div>
            </div>

            <Tabs defaultValue="nutrition" className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-8">
                <TabsTrigger value="nutrition" className="flex items-center gap-2">
                  <DogBowl className="w-4 h-4" />
                  <span>Nutrition</span>
                </TabsTrigger>
                <TabsTrigger value="grooming" className="flex items-center gap-2">
                  <Scissors className="w-4 h-4" />
                  <span>Grooming</span>
                </TabsTrigger>
                <TabsTrigger value="exercise" className="flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  <span>Exercise</span>
                </TabsTrigger>
                <TabsTrigger value="health" className="flex items-center gap-2">
                  <Stethoscope className="w-4 h-4" />
                  <span>Health</span>
                </TabsTrigger>
                <TabsTrigger value="training" className="flex items-center gap-2">
                  <Brain className="w-4 h-4" />
                  <span>Training</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="nutrition" className="space-y-8">
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Feeding Your Dog</h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      Proper nutrition is essential for your dog's overall health and wellbeing. A balanced diet
                      provides the energy and nutrients needed for growth, maintenance, and activity.
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      The amount and type of food your dog needs depends on several factors, including age, size, breed,
                      activity level, and health status. Always consult with your veterinarian to determine the best
                      diet for your specific dog.
                    </p>
                    <h4 className="text-xl font-bold mt-6 mb-3">Key Nutritional Components</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 mt-2 bg-blue-600 rounded-full dark:bg-blue-400"></div>
                        <span>
                          <strong>Protein:</strong> Essential for muscle development and repair
                        </span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 mt-2 bg-blue-600 rounded-full dark:bg-blue-400"></div>
                        <span>
                          <strong>Fats:</strong> Provide energy and support cell function
                        </span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 mt-2 bg-blue-600 rounded-full dark:bg-blue-400"></div>
                        <span>
                          <strong>Carbohydrates:</strong> Supply energy and fiber
                        </span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 mt-2 bg-blue-600 rounded-full dark:bg-blue-400"></div>
                        <span>
                          <strong>Vitamins & Minerals:</strong> Support various bodily functions
                        </span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 mt-2 bg-blue-600 rounded-full dark:bg-blue-400"></div>
                        <span>
                          <strong>Water:</strong> Critical for all bodily functions
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative rounded-lg overflow-hidden">
                    <Image
                      src="/placeholder.svg?height=500&width=700"
                      alt="Dog eating from bowl"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="grid gap-6 mt-8 md:grid-cols-3">
                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <h4 className="text-lg font-bold">Puppies</h4>
                      <p className="text-gray-700 dark:text-gray-300">
                        Puppies need more calories and nutrients to support their rapid growth. They should be fed 3-4
                        times daily with food specifically formulated for puppies.
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <h4 className="text-lg font-bold">Adult Dogs</h4>
                      <p className="text-gray-700 dark:text-gray-300">
                        Adult dogs typically need two meals per day. The amount depends on size, breed, and activity
                        level. Maintain a consistent feeding schedule.
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <h4 className="text-lg font-bold">Senior Dogs</h4>
                      <p className="text-gray-700 dark:text-gray-300">
                        Older dogs often need fewer calories but more specific nutrients. Senior-specific formulas can
                        help address age-related issues.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="grooming" className="space-y-8">
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Grooming Essentials</h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      Regular grooming is essential for your dog's health and comfort. It helps prevent skin issues,
                      reduces shedding, and gives you an opportunity to check for any abnormalities.
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      Grooming needs vary widely depending on your dog's coat type, length, and breed. Some dogs require
                      daily brushing, while others may need less frequent attention.
                    </p>
                    <h4 className="text-xl font-bold mt-6 mb-3">Basic Grooming Routine</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start space-x-3">
                        <div className="p-1 bg-pink-100 rounded-full dark:bg-pink-900">
                          <Scissors className="w-4 h-4 text-pink-600 dark:text-pink-400" />
                        </div>
                        <div>
                          <strong className="block">Brushing</strong>
                          <span className="text-gray-700 dark:text-gray-300">
                            Regular brushing removes loose hair, prevents mats, and distributes natural oils.
                          </span>
                        </div>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="p-1 bg-pink-100 rounded-full dark:bg-pink-900">
                          <Scissors className="w-4 h-4 text-pink-600 dark:text-pink-400" />
                        </div>
                        <div>
                          <strong className="block">Bathing</strong>
                          <span className="text-gray-700 dark:text-gray-300">
                            Most dogs need bathing every 1-3 months, using dog-specific shampoo.
                          </span>
                        </div>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="p-1 bg-pink-100 rounded-full dark:bg-pink-900">
                          <Scissors className="w-4 h-4 text-pink-600 dark:text-pink-400" />
                        </div>
                        <div>
                          <strong className="block">Nail Trimming</strong>
                          <span className="text-gray-700 dark:text-gray-300">
                            Keep nails trimmed to prevent discomfort and mobility issues.
                          </span>
                        </div>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="p-1 bg-pink-100 rounded-full dark:bg-pink-900">
                          <Scissors className="w-4 h-4 text-pink-600 dark:text-pink-400" />
                        </div>
                        <div>
                          <strong className="block">Ear Cleaning</strong>
                          <span className="text-gray-700 dark:text-gray-300">
                            Regular ear checks and gentle cleaning prevent infections.
                          </span>
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div className="relative rounded-lg overflow-hidden">
                    <Image
                      src="/placeholder.svg?height=500&width=700"
                      alt="Dog being groomed"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h4 className="text-xl font-bold">Coat Type Guide</h4>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="space-y-2">
                        <h5 className="font-bold">Short Coats</h5>
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          Breeds like Beagles and Boxers need weekly brushing with a soft bristle brush or rubber
                          grooming tool.
                        </p>
                      </div>
                      <div className="space-y-2">
                        <h5 className="font-bold">Medium to Long Coats</h5>
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          Breeds like Golden Retrievers need brushing 2-3 times weekly with slicker brushes and combs.
                        </p>
                      </div>
                      <div className="space-y-2">
                        <h5 className="font-bold">Double Coats</h5>
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          Breeds like Huskies need regular brushing with undercoat rakes, especially during shedding
                          seasons.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="exercise" className="space-y-8">
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Exercise & Activity</h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      Regular exercise is vital for your dog's physical and mental health. It helps maintain a healthy
                      weight, strengthens muscles, and prevents behavioral problems.
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      Exercise needs vary greatly depending on your dog's age, breed, size, and health status. Working
                      and sporting breeds typically need more activity than toy breeds or senior dogs.
                    </p>
                    <h4 className="text-xl font-bold mt-6 mb-3">Benefits of Regular Exercise</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 mt-2 bg-green-600 rounded-full dark:bg-green-400"></div>
                        <span>Helps maintain healthy weight and muscle tone</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 mt-2 bg-green-600 rounded-full dark:bg-green-400"></div>
                        <span>Reduces destructive behavior and anxiety</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 mt-2 bg-green-600 rounded-full dark:bg-green-400"></div>
                        <span>Improves cardiovascular health and endurance</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 mt-2 bg-green-600 rounded-full dark:bg-green-400"></div>
                        <span>Strengthens the bond between you and your dog</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 mt-2 bg-green-600 rounded-full dark:bg-green-400"></div>
                        <span>Provides mental stimulation and enrichment</span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative rounded-lg overflow-hidden">
                    <Image
                      src="/placeholder.svg?height=500&width=700"
                      alt="Dog playing in park"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="grid gap-6 mt-8 md:grid-cols-3">
                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <h4 className="text-lg font-bold">High Energy Breeds</h4>
                      <p className="text-gray-700 dark:text-gray-300">
                        Border Collies, Australian Shepherds, and Huskies need 1-2 hours of vigorous activity daily,
                        including running, hiking, or agility training.
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <h4 className="text-lg font-bold">Medium Energy Breeds</h4>
                      <p className="text-gray-700 dark:text-gray-300">
                        Labradors, Golden Retrievers, and Beagles need 30-60 minutes of moderate exercise daily, such as
                        brisk walks and play sessions.
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <h4 className="text-lg font-bold">Low Energy Breeds</h4>
                      <p className="text-gray-700 dark:text-gray-300">
                        Bulldogs, Basset Hounds, and many toy breeds need 20-30 minutes of light exercise daily, with
                        shorter, more frequent walks.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="health" className="space-y-8">
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Health Care</h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      Preventative health care is essential for your dog's wellbeing and longevity. Regular veterinary
                      check-ups, vaccinations, and parasite prevention are key components.
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      Being proactive about your dog's health can help catch potential issues early, when they're often
                      easier and less expensive to treat.
                    </p>
                    <h4 className="text-xl font-bold mt-6 mb-3">Essential Health Care</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start space-x-3">
                        <div className="p-1 bg-blue-100 rounded-full dark:bg-blue-900">
                          <Stethoscope className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <strong className="block">Regular Vet Visits</strong>
                          <span className="text-gray-700 dark:text-gray-300">
                            Annual check-ups for adult dogs, more frequent for puppies and seniors.
                          </span>
                        </div>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="p-1 bg-blue-100 rounded-full dark:bg-blue-900">
                          <Stethoscope className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <strong className="block">Vaccinations</strong>
                          <span className="text-gray-700 dark:text-gray-300">
                            Core vaccines protect against serious, life-threatening diseases.
                          </span>
                        </div>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="p-1 bg-blue-100 rounded-full dark:bg-blue-900">
                          <Stethoscope className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <strong className="block">Parasite Prevention</strong>
                          <span className="text-gray-700 dark:text-gray-300">
                            Regular prevention for fleas, ticks, heartworm, and intestinal parasites.
                          </span>
                        </div>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="p-1 bg-blue-100 rounded-full dark:bg-blue-900">
                          <Stethoscope className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <strong className="block">Dental Care</strong>
                          <span className="text-gray-700 dark:text-gray-300">
                            Regular teeth cleaning prevents dental disease and other health issues.
                          </span>
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div className="relative rounded-lg overflow-hidden">
                    <Image
                      src="/placeholder.svg?height=500&width=700"
                      alt="Dog at veterinarian"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h4 className="text-xl font-bold">Warning Signs to Watch For</h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <ul className="space-y-2">
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-red-600 rounded-full dark:bg-red-400"></div>
                          <span>Changes in appetite or water consumption</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-red-600 rounded-full dark:bg-red-400"></div>
                          <span>Unusual lethargy or decreased activity</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-red-600 rounded-full dark:bg-red-400"></div>
                          <span>Vomiting or diarrhea</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-red-600 rounded-full dark:bg-red-400"></div>
                          <span>Coughing, sneezing, or difficulty breathing</span>
                        </li>
                      </ul>
                      <ul className="space-y-2">
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-red-600 rounded-full dark:bg-red-400"></div>
                          <span>Changes in urination habits</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-red-600 rounded-full dark:bg-red-400"></div>
                          <span>Limping or difficulty moving</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-red-600 rounded-full dark:bg-red-400"></div>
                          <span>Unusual lumps or bumps</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-red-600 rounded-full dark:bg-red-400"></div>
                          <span>Bad breath or drooling</span>
                        </li>
                      </ul>
                    </div>
                    <p className="mt-4 text-gray-700 dark:text-gray-300">
                      If you notice any of these signs, contact your veterinarian promptly.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="training" className="space-y-8">
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Training & Behavior</h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      Training is essential for a well-behaved, happy dog and a harmonious household. It provides mental
                      stimulation and strengthens the bond between you and your dog.
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      Positive reinforcement training—rewarding desired behaviors rather than punishing unwanted ones—is
                      the most effective and humane approach.
                    </p>
                    <h4 className="text-xl font-bold mt-6 mb-3">Training Basics</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start space-x-3">
                        <div className="p-1 bg-purple-100 rounded-full dark:bg-purple-900">
                          <Brain className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <strong className="block">Consistency</strong>
                          <span className="text-gray-700 dark:text-gray-300">
                            Use the same commands and rules consistently to avoid confusion.
                          </span>
                        </div>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="p-1 bg-purple-100 rounded-full dark:bg-purple-900">
                          <Brain className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <strong className="block">Timing</strong>
                          <span className="text-gray-700 dark:text-gray-300">
                            Reward or redirect immediately after the behavior for clear association.
                          </span>
                        </div>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="p-1 bg-purple-100 rounded-full dark:bg-purple-900">
                          <Brain className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <strong className="block">Patience</strong>
                          <span className="text-gray-700 dark:text-gray-300">
                            Learning takes time. Keep sessions short and positive.
                          </span>
                        </div>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="p-1 bg-purple-100 rounded-full dark:bg-purple-900">
                          <Brain className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <strong className="block">Positive Reinforcement</strong>
                          <span className="text-gray-700 dark:text-gray-300">
                            Reward good behavior with treats, praise, or play.
                          </span>
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div className="relative rounded-lg overflow-hidden">
                    <Image
                      src="/placeholder.svg?height=500&width=700"
                      alt="Dog training session"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="grid gap-6 mt-8 md:grid-cols-2">
                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <h4 className="text-lg font-bold">Essential Commands</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-purple-600 rounded-full dark:bg-purple-400"></div>
                          <span>
                            <strong>Sit:</strong> The foundation of obedience training
                          </span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-purple-600 rounded-full dark:bg-purple-400"></div>
                          <span>
                            <strong>Stay:</strong> Teaches impulse control and patience
                          </span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-purple-600 rounded-full dark:bg-purple-400"></div>
                          <span>
                            <strong>Come:</strong> Critical for safety and off-leash reliability
                          </span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-purple-600 rounded-full dark:bg-purple-400"></div>
                          <span>
                            <strong>Leave it:</strong> Prevents picking up harmful items
                          </span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-purple-600 rounded-full dark:bg-purple-400"></div>
                          <span>
                            <strong>Down:</strong> Useful for settling your dog in public
                          </span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <h4 className="text-lg font-bold">Socialization</h4>
                      <p className="text-gray-700 dark:text-gray-300 mb-4">
                        Proper socialization helps your dog become comfortable with different people, animals,
                        environments, and experiences.
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-purple-600 rounded-full dark:bg-purple-400"></div>
                          <span>Start early, ideally during the critical period (3-14 weeks)</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-purple-600 rounded-full dark:bg-purple-400"></div>
                          <span>Expose gradually to new experiences in a positive way</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 mt-2 bg-purple-600 rounded-full dark:bg-purple-400"></div>
                          <span>Use treats and praise to create positive associations</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-24 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-950 dark:to-purple-950">
          <div className="container px-4 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Have Questions About Dog Care?
                </h2>
                <p className="max-w-[700px] text-gray-700 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-300">
                  Our team of dog experts is here to help. Reach out with any questions about breeds, care, or training.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/contact">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600">
                    Contact Us
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/breeds">
                  <Button size="lg" variant="outline">
                    Explore Breeds
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
