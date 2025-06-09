import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { MapPin } from "lucide-react"

interface BlogCardProps {
  blog: {
    title: string
    excerpt: string
    image: string
    location: string
    category: string
    date: string
  }
}

export function BlogCard({ blog }: BlogCardProps) {
  return (
    <Link href={`/blogs/${blog.title.toLowerCase().replace(/\s+/g, "-")}`}>
      <Card className="overflow-hidden h-full transition-all duration-200 hover:shadow-md hover:border-blue-200 bg-white">
        <div className="relative">
          <Image
            src={blog.image || "/placeholder.svg"}
            alt={blog.title}
            width={400}
            height={200}
            className="w-full h-48 object-cover"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge className="bg-blue-600 hover:bg-blue-700 text-white">{blog.category}</Badge>
          </div>
          <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white/80 text-gray-700 px-2 py-1 rounded-full text-xs">
            <MapPin className="h-3 w-3" />
            {blog.location}
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-bold text-lg mb-2 line-clamp-2 text-gray-900">{blog.title}</h3>
          <p className="text-gray-600 text-sm line-clamp-3">{blog.excerpt}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
          <span className="text-xs text-gray-500">{blog.date}</span>
          <span className="text-blue-600 text-sm font-medium">पूरा पढ़ें</span>
        </CardFooter>
      </Card>
    </Link>
  )
}
