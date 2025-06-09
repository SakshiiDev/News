"use client"

import { m } from "framer-motion"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { GavelIcon, BookOpen, Leaf, Music, Users, AlertTriangle } from "lucide-react"

const categories = [
  {
    name: "राजनीति",
    icon: <GavelIcon className="h-8 w-8" />,
    href: "/categories/politics",
    color: "bg-blue-50 text-blue-600 border-blue-200",
  },
  {
    name: "अपराध",
    icon: <AlertTriangle className="h-8 w-8" />,
    href: "/categories/crime",
    color: "bg-red-50 text-red-600 border-red-200",
  },
  {
    name: "शिक्षा",
    icon: <BookOpen className="h-8 w-8" />,
    href: "/categories/education",
    color: "bg-green-50 text-green-600 border-green-200",
  },
  {
    name: "कृषि",
    icon: <Leaf className="h-8 w-8" />,
    href: "/categories/agriculture",
    color: "bg-yellow-50 text-yellow-600 border-yellow-200",
  },
  {
    name: "सांस्कृतिक आयोजन",
    icon: <Music className="h-8 w-8" />,
    href: "/categories/culture",
    color: "bg-purple-50 text-purple-600 border-purple-200",
  },
  {
    name: "युवा समाचार",
    icon: <Users className="h-8 w-8" />,
    href: "/categories/youth",
    color: "bg-pink-50 text-pink-600 border-pink-200",
  },
]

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

export function NewsCategories() {
  return (
    <m.div
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
    >
      {categories.map((category) => (
        <m.div key={category.name} variants={item}>
          <Link href={category.href}>
            <Card
              className={`h-full border-2 hover:shadow-lg transition-all duration-300 overflow-hidden group ${category.color}`}
            >
              <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full">
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300">{category.icon}</div>
                <h3 className="font-semibold text-sm">{category.name}</h3>
              </CardContent>
            </Card>
          </Link>
        </m.div>
      ))}
    </m.div>
  )
}
