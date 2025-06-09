"use client"

import { m } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"

const featuredNews = [
  {
    id: 1,
    title: "खतौली में नया औद्योगिक क्षेत्र स्थापित, हजारों युवाओं को मिलेगा रोजगार",
    excerpt: "खतौली में नए औद्योगिक क्षेत्र की स्थापना से क्षेत्र के विकास को मिलेगी गति, स्थानीय युवाओं के लिए रोजगार के अवसर बढ़ेंगे।",
    image: "/placeholder.svg?height=400&width=600",
    category: "विकास",
    location: "खतौली",
    date: "15 जून, 2025",
  },
  {
    id: 2,
    title: "जनसठ में किसानों का प्रदर्शन, फसल के उचित मूल्य की मांग",
    excerpt: "जनसठ के किसानों ने फसल के उचित मूल्य की मांग को लेकर प्रदर्शन किया, प्रशासन से वार्ता जारी।",
    image: "/placeholder.svg?height=400&width=600",
    category: "कृषि",
    location: "जनसठ",
    date: "14 जून, 2025",
  },
  {
    id: 3,
    title: "बुढाना में शिक्षा विभाग द्वारा नई पहल, छात्रों को मिलेंगे डिजिटल उपकरण",
    excerpt: "बुढाना के सरकारी स्कूलों में छात्रों को डिजिटल शिक्षा के लिए टैबलेट वितरित किए जाएंगे, शिक्षा का स्तर सुधरेगा।",
    image: "/placeholder.svg?height=400&width=600",
    category: "शिक्षा",
    location: "बुढाना",
    date: "13 जून, 2025",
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

export function FeaturedNews() {
  return (
    <m.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
    >
      {featuredNews.map((news) => (
        <m.div key={news.id} variants={item}>
          <Link href={`/news/${news.id}`}>
            <Card className="h-full border border-gray-200 hover:shadow-xl hover:border-blue-300 transition-all duration-300 overflow-hidden group bg-white">
              <div className="relative h-48">
                <Image
                  src={news.image || "/placeholder.svg"}
                  alt={news.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <Badge className="bg-blue-600 hover:bg-blue-700 text-white">{news.category}</Badge>
                </div>
              </div>
              <CardContent className="p-5">
                <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {news.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{news.excerpt}</p>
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
