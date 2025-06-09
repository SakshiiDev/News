"use client"

import { m } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"

const localNews = [
  {
    id: 1,
    title: "पुरकाज़ी में सड़क निर्माण कार्य शुरू, यातायात में होगा सुधार",
    image: "/placeholder.svg?height=200&width=300",
    category: "विकास",
    location: "पुरकाज़ी",
    date: "12 जून, 2025",
  },
  {
    id: 2,
    title: "चरथावल में स्वास्थ्य शिविर का आयोजन, सैकड़ों लोगों ने कराई जांच",
    image: "/placeholder.svg?height=200&width=300",
    category: "स्वास्थ्य",
    location: "चरथावल",
    date: "11 जून, 2025",
  },
  {
    id: 3,
    title: "मोरना में पेयजल समस्या पर बैठक, अधिकारियों ने दिए समाधान के आश्वासन",
    image: "/placeholder.svg?height=200&width=300",
    category: "समस्या",
    location: "मोरना",
    date: "10 जून, 2025",
  },
  {
    id: 4,
    title: "शाहपुर में युवा प्रतिभाओं का सम्मान समारोह, मिले पुरस्कार",
    image: "/placeholder.svg?height=200&width=300",
    category: "शिक्षा",
    location: "शाहपुर",
    date: "9 जून, 2025",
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

export function LocalUpdates() {
  return (
    <m.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
    >
      {localNews.map((news) => (
        <m.div key={news.id} variants={item}>
          <Link href={`/news/${news.id}`}>
            <Card className="h-full border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all duration-300 overflow-hidden group bg-white">
              <div className="relative h-40">
                <Image
                  src={news.image || "/placeholder.svg"}
                  alt={news.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2">
                  <Badge className="bg-blue-600 hover:bg-blue-700 text-white text-xs">{news.category}</Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-sm mb-2 text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {news.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center">
                    <MapPin className="h-3 w-3 mr-1" />
                    <span>{news.location}</span>
                  </div>
                  <div className="flex items-center">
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
