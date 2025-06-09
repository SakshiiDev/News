import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, Flag, TrendingUp, Search } from "lucide-react"
import { WhatsAppCTA } from "@/components/whatsapp-cta"

export default function NationalPage() {
  const nationalNews = [
    {
      id: 1,
      title: "Government Announces New Education Policy, Focus on Skill Development",
      excerpt:
        "The new education policy aims to revolutionize the learning system with emphasis on practical skills and vocational training.",
      image: "/placeholder.svg?height=300&width=500",
      category: "Education",
      date: "June 15, 2025",
      readTime: "5 min read",
    },
    {
      id: 2,
      title: "Parliament Passes New Agriculture Reform Bill with Unanimous Support",
      excerpt:
        "Historic agriculture reform bill passed to support farmers with better pricing and modern farming techniques.",
      image: "/placeholder.svg?height=300&width=500",
      category: "Politics",
      date: "June 14, 2025",
      readTime: "7 min read",
    },
    {
      id: 3,
      title: "Indian Economy Shows Strong Growth in First Quarter, Experts Optimistic",
      excerpt: "Economic indicators show positive trends with GDP growth exceeding expectations in the first quarter.",
      image: "/placeholder.svg?height=300&width=500",
      category: "Economy",
      date: "June 13, 2025",
      readTime: "6 min read",
    },
    {
      id: 4,
      title: "National Health Mission Expands to Cover Mental Health Services",
      excerpt:
        "Government expands healthcare coverage to include comprehensive mental health services across the country.",
      image: "/placeholder.svg?height=300&width=500",
      category: "Health",
      date: "June 12, 2025",
      readTime: "4 min read",
    },
    {
      id: 5,
      title: "Digital India Initiative Reaches New Milestone with Rural Connectivity",
      excerpt: "Digital India program successfully connects remote villages with high-speed internet infrastructure.",
      image: "/placeholder.svg?height=300&width=500",
      category: "Technology",
      date: "June 11, 2025",
      readTime: "5 min read",
    },
    {
      id: 6,
      title: "Climate Action Plan: India Commits to Carbon Neutrality by 2070",
      excerpt:
        "Comprehensive climate action plan unveiled with ambitious targets for renewable energy and carbon reduction.",
      image: "/placeholder.svg?height=300&width=500",
      category: "Environment",
      date: "June 10, 2025",
      readTime: "8 min read",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-orange-50 via-white to-green-50 py-12">
        <div className="container px-4 mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-6 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-sm"></div>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900">National News</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest national news and developments from across India.
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="py-8 bg-white border-b">
        <div className="container px-4 mx-auto">
          <div className="max-w-md mx-auto relative">
            <Input
              type="text"
              placeholder="Search national news..."
              className="pl-10 pr-4 py-2 rounded-full border-gray-200 focus:border-orange-500"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
        </div>
      </section>

      {/* Featured News */}
      <section className="py-12 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <TrendingUp className="h-6 w-6 text-orange-500" />
            <h2 className="text-2xl font-bold text-gray-900">Trending National News</h2>
          </div>

          {/* Main Featured Article */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              <Card className="overflow-hidden shadow-lg">
                <div className="relative h-64 md:h-80">
                  <Image
                    src={nationalNews[0].image || "/placeholder.svg"}
                    alt={nationalNews[0].title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-orange-500 text-white flex items-center gap-1">
                      <Flag className="h-3 w-3" />
                      {nationalNews[0].category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{nationalNews[0].title}</h3>
                  <p className="text-gray-600 mb-4">{nationalNews[0].excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{nationalNews[0].date}</span>
                    </div>
                    <span>{nationalNews[0].readTime}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Side Articles */}
            <div className="space-y-6">
              {nationalNews.slice(1, 3).map((news) => (
                <Card key={news.id} className="overflow-hidden">
                  <div className="relative h-32">
                    <Image src={news.image || "/placeholder.svg"} alt={news.title} fill className="object-cover" />
                  </div>
                  <CardContent className="p-4">
                    <Badge className="bg-blue-100 text-blue-700 mb-2">{news.category}</Badge>
                    <h4 className="font-bold text-sm mb-2 line-clamp-2">{news.title}</h4>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{news.date}</span>
                      <span>{news.readTime}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* News Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nationalNews.slice(3).map((news) => (
              <Card key={news.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image src={news.image || "/placeholder.svg"} alt={news.title} fill className="object-cover" />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-green-600 text-white">{news.category}</Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-lg mb-2 line-clamp-2">{news.title}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{news.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{news.date}</span>
                    </div>
                    <span>{news.readTime}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="flex justify-center mt-12">
            <Button className="bg-orange-600 hover:bg-orange-700 text-white rounded-full px-8">
              Load More National News
            </Button>
          </div>
        </div>
      </section>

      <WhatsAppCTA />
    </div>
  )
}
