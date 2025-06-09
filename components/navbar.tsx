"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Menu, Search, X, MapPin, ChevronDown } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const areas = ["मऊ", "मिर्ज़ापुर", "बलिया", "गाज़ीपुर", "वाराणसी", "आज़मगढ़"]
  const categories = ["शिक्षा", "व्यापार", "कृषि", "संस्कृति", "स्वास्थ्य", "विकास"]

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="container px-4 mx-auto">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-sky-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <div>
              <span className="text-xl font-bold text-sky-900">Mera</span>
              <span className="text-xl font-bold text-sky-600">Area</span>
              <span className="text-sm text-gray-500 block leading-none">.com</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-sky-600 font-medium">
              होम
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-gray-700 hover:text-sky-600 font-medium">
                क्षेत्र <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {areas.map((area) => (
                  <DropdownMenuItem key={area}>
                    <Link href={`/blogs?area=${area}`}>{area}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-gray-700 hover:text-sky-600 font-medium">
                श्रेणी <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {categories.map((category) => (
                  <DropdownMenuItem key={category}>
                    <Link href={`/blogs?category=${category}`}>{category}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/blogs" className="text-gray-700 hover:text-sky-600 font-medium">
              सभी समाचार
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-sky-600 font-medium">
              हमारे बारे में
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-sky-600 font-medium">
              संपर्क
            </Link>
          </div>

          {/* Search and Mobile Menu */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="hidden md:flex relative">
              <Input
                type="text"
                placeholder="खोजें..."
                className="pl-10 pr-4 py-2 w-64 border-gray-200 focus:border-sky-500"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>

            {/* Area Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="hidden md:flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>मऊ</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {areas.map((area) => (
                  <DropdownMenuItem key={area}>{area}</DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <div className="space-y-4">
              {/* Mobile Search */}
              <div className="relative">
                <Input
                  type="text"
                  placeholder="खोजें..."
                  className="pl-10 pr-4 py-2 border-gray-200 focus:border-sky-500"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              </div>

              {/* Mobile Navigation Links */}
              <div className="space-y-2">
                <Link href="/" className="block py-2 text-gray-700 hover:text-sky-600 font-medium">
                  होम
                </Link>
                <Link href="/blogs" className="block py-2 text-gray-700 hover:text-sky-600 font-medium">
                  सभी समाचार
                </Link>
                <Link href="/about" className="block py-2 text-gray-700 hover:text-sky-600 font-medium">
                  हमारे बारे में
                </Link>
                <Link href="/contact" className="block py-2 text-gray-700 hover:text-sky-600 font-medium">
                  संपर्क
                </Link>
              </div>

              {/* Mobile Areas */}
              <div>
                <h3 className="font-medium text-gray-900 mb-2">क्षेत्र</h3>
                <div className="flex flex-wrap gap-2">
                  {areas.map((area) => (
                    <Badge
                      key={area}
                      variant="outline"
                      className="bg-white hover:bg-sky-50 text-sky-700 border-sky-200"
                    >
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
