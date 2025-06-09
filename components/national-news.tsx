"use client"

import { m } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Flag } from "lucide-react"

const nationalNews = [
  {
    id: 1,
    title: "Government Announces New Education Policy, Focus on Skill Development",
    image: "/placeholder.svg?height=200&width=300",
    category: "Education",
    date: "June 15, 2025",
  },
  {
    id: 2,
    title: "Parliament Passes New Agriculture Reform Bill with Unanimous Support",
    image: "/placeholder.svg?height=200&width=300",
    category: "Politics",
    date: "June 14, 2025",
  },
  {
    id: 3,
    title: "Indian Economy Shows Strong Growth in First Quarter, Experts Optimistic",
    image: "/placeholder.svg?height=200&width=300",
    category: "Economy",
    date: "June 13, 2025",
  },
  {
    id: 4,
    title: "National Health Mission Expands to Cover Mental Health Services",
    image: "/placeholder.svg?height=200&width=300",
    category: "Health",
    date: "June 12, 2025",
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

export function NationalNews() {
  return (
    <m.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
    >
      {nationalNews.map((news) => (
        <m.div key={news.id} variants={item}>
          <Link href={`/national/${news.id}`}>
            <Card className="h-full border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 overflow-hidden group bg-white">
              <div className="relative h-40">
                <Image
                  src={news.image || "/placeholder.svg"}
                  alt={news.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2">
                  <Badge className="bg-orange-500 hover:bg-orange-600 text-white text-xs flex items-center gap-1">
                    <Flag className="h-3 w-3" /> National
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-sm mb-2 text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 font-inter">
                  {news.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center font-inter">
                    <span>{news.category}</span>
                  </div>
                  <div className="flex items-center font-inter">
                    <Calendar className="h-3 w-3 mr-1" />
                    <span>{news.date}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </m.div>
      ))}
    </m.div>
  )
}
