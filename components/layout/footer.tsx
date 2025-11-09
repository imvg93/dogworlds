import Link from "next/link"
import { PawPrintIcon as Paw, Facebook, Twitter, Instagram, Youtube } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 border-t dark:border-gray-800">
      <div className="container px-4 py-12 mx-auto">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-10 h-10 bg-pink-600 rounded-full">
                <Paw className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">DogWorld</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Your comprehensive guide to dogs from around the world. Discover breeds, care tips, and more.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400">
                <Facebook className="w-5 h-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400">
                <Twitter className="w-5 h-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400">
                <Instagram className="w-5 h-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400">
                <Youtube className="w-5 h-5" />
                <span className="sr-only">YouTube</span>
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/breeds"
                  className="text-sm text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400"
                >
                  All Breeds
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400"
                >
                  About Dogs
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold">Dog Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/breeds?category=sporting"
                  className="text-sm text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400"
                >
                  Sporting Dogs
                </Link>
              </li>
              <li>
                <Link
                  href="/breeds?category=hound"
                  className="text-sm text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400"
                >
                  Hound Dogs
                </Link>
              </li>
              <li>
                <Link
                  href="/breeds?category=working"
                  className="text-sm text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400"
                >
                  Working Dogs
                </Link>
              </li>
              <li>
                <Link
                  href="/breeds?category=terrier"
                  className="text-sm text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400"
                >
                  Terrier Group
                </Link>
              </li>
              <li>
                <Link
                  href="/breeds?category=toy"
                  className="text-sm text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400"
                >
                  Toy Group
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold">Newsletter</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Subscribe to our newsletter for the latest updates on dog breeds, care tips, and more.
            </p>
            <form className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 text-sm bg-white border rounded-md dark:bg-gray-800 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-600 dark:focus:ring-pink-400"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full px-3 py-2 text-sm font-medium text-white bg-pink-600 rounded-md hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-600 dark:focus:ring-pink-400"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t dark:border-gray-800">
          <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              &copy; {new Date().getFullYear()} DogWorld. All rights reserved.
            </p>
            <div className="flex space-x-4 text-sm text-gray-500 dark:text-gray-400">
              <Link href="#" className="hover:text-pink-600 dark:hover:text-pink-400">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-pink-600 dark:hover:text-pink-400">
                Terms of Service
              </Link>
              <Link href="#" className="hover:text-pink-600 dark:hover:text-pink-400">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
