"use client"

import { m } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Play } from "lucide-react"

const videos = [
  {
    id: 1,
    title: "मिरानपुर में सांस्कृतिक कार्यक्रम का आयोजन, देखें पूरी रिपोर्ट",
    thumbnail: "/placeholder.svg?height=400&width=600",
    duration: "5:24",
    location: "मिरानपुर",
    date: "12 जून, 2025",
  },
  {
    id: 2,
    title: "तिताई में किसानों की समस्याओं पर विशेष रिपोर्ट, सुनें किसानों की बात",
    thumbnail: "/placeholder.svg?height=400&width=600",
    duration: "7:15",
    location: "तिताई",
    date: "10 जून, 2025",
  },
  {
    id: 3,
    title: "बागड़ा में स्कूल की दुर्दशा पर ग्राउंड रिपोर्ट, देखें हकीकत",
    thumbnail: "/placeholder.svg?height=400&width=600",
    duration: "6:42",
    location: "बागड़ा",
    date: "8 जून, 2025",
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

export function VideoSection() {
  return (
    <m.div
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
    >
      {videos.map((video) => (
        <m.div key={video.id} variants={item}>
          <Link href={`/videos/${video.id}`}>
            <Card className="h-full border border-gray-200 hover:shadow-xl hover:border-red-300 transition-all duration-300 overflow-hidden group bg-white">
              <div className="relative h-48">
                <Image
                  src={video.thumbnail || "/placeholder.svg"}
                  alt={video.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-red-600/90 rounded-full p-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Play className="h-8 w-8 text-white" fill="white" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2">
                  <Badge className="bg-black/80 text-white">{video.duration}</Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 group-hover:text-red-600 transition-colors line-clamp-2 mb-2">
                  {video.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center">
                    <MapPin className="h-3 w-3 mr-1" />
                    <span>{video.location}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    <span>{video.date}</span>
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
