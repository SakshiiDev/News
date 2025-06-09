import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Play, Search, Filter, MapPin, Eye, Clock } from "lucide-react"
import { WhatsAppCTA } from "@/components/whatsapp-cta"

export default function VideosPage() {
  const videos = [
    {
      id: 1,
      title: "जानसठ में किसानों का प्रदर्शन - LIVE रिपोर्ट",
      thumbnail: "/placeholder.svg?height=400&width=600",
      duration: "8:45",
      views: "12.5K",
      location: "जानसठ",
      category: "कृषि",
      date: "2 घंटे पहले",
      isLive: true,
    },
    {
      id: 2,
      title: "बुढाना में नए स्वास्थ्य केंद्र का उद्घाटन",
      thumbnail: "/placeholder.svg?height=400&width=600",
      duration: "5:32",
      views: "8.2K",
      location: "बुढाना",
      category: "स्वास्थ्य",
      date: "4 घंटे पहले",
      isLive: false,
    },
    {
      id: 3,
      title: "खतौली में शिक्षा मेला - विशेष कवरेज",
      thumbnail: "/placeholder.svg?height=400&width=600",
      duration: "12:18",
      views: "15.7K",
      location: "खतौली",
      category: "शिक्षा",
      date: "6 घंटे पहले",
      isLive: false,
    },
    {
      id: 4,
      title: "चरथावल में सड़क निर्माण की प्रगति",
      thumbnail: "/placeholder.svg?height=400&width=600",
      duration: "7:23",
      views: "6.8K",
      location: "चरथावल",
      category: "विकास",
      date: "1 दिन पहले",
      isLive: false,
    },
    {
      id: 5,
      title: "मोरना में सांस्कृतिक कार्यक्रम का आयोजन",
      thumbnail: "/placeholder.svg?height=400&width=600",
      duration: "15:42",
      views: "22.1K",
      location: "मोरना",
      category: "संस्कृति",
      date: "2 दिन पहले",
      isLive: false,
    },
    {
      id: 6,
      title: "पुरकाज़ी में युवा रोजगार मेला",
      thumbnail: "/placeholder.svg?height=400&width=600",
      duration: "9:15",
      views: "11.3K",
      location: "पुरकाज़ी",
      category: "रोजगार",
      date: "3 दिन पहले",
      isLive: false,
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-red-50 to-red-100 py-12">
        <div className="container px-4 mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-red-900 mb-4">वीडियो रिपोर्ट्स</h1>
          <p className="text-lg text-red-700 max-w-2xl mx-auto">
            मुज़फ्फरनगर की हर खबर को देखें, सुनें और समझें। हमारी वीडियो रिपोर्ट्स के साथ।
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-white border-b">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:max-w-md">
              <Input
                type="text"
                placeholder="वीडियो खोजें..."
                className="pl-10 pr-4 py-2 rounded-full border-gray-200 focus:border-red-500"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>

            <div className="flex flex-wrap gap-3 items-center w-full md:w-auto">
              <Select>
                <SelectTrigger className="w-[180px] border-gray-200">
                  <SelectValue placeholder="क्षेत्र चुनें" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">सभी क्षेत्र</SelectItem>
                  <SelectItem value="jansath">जानसठ</SelectItem>
                  <SelectItem value="budhana">बुढाना</SelectItem>
                  <SelectItem value="khatauli">खतौली</SelectItem>
                  <SelectItem value="charthwal">चरथावल</SelectItem>
                  <SelectItem value="morna">मोरना</SelectItem>
                  <SelectItem value="purkazi">पुरकाज़ी</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-[180px] border-gray-200">
                  <SelectValue placeholder="श्रेणी चुनें" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">सभी श्रेणी</SelectItem>
                  <SelectItem value="agriculture">कृषि</SelectItem>
                  <SelectItem value="health">स्वास्थ्य</SelectItem>
                  <SelectItem value="education">शिक्षा</SelectItem>
                  <SelectItem value="development">विकास</SelectItem>
                  <SelectItem value="culture">संस्कृति</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" className="border-gray-200 text-red-700 hover:bg-red-50">
                <Filter className="h-4 w-4 mr-2" /> फ़िल्टर
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video) => (
              <Card key={video.id} className="overflow-hidden hover:shadow-lg transition-shadow bg-white">
                <div className="relative">
                  <Image
                    src={video.thumbnail || "/placeholder.svg"}
                    alt={video.title}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                  />

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors cursor-pointer group">
                    <div className="bg-red-600 rounded-full p-4 group-hover:scale-110 transition-transform shadow-lg">
                      <Play className="h-8 w-8 text-white" fill="white" />
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="absolute bottom-2 right-2">
                    <Badge className="bg-black/80 text-white">{video.duration}</Badge>
                  </div>

                  {/* Live Badge */}
                  {video.isLive && (
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-red-600 text-white animate-pulse">🔴 LIVE</Badge>
                    </div>
                  )}

                  {/* Category Badge */}
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-blue-600 text-white">{video.category}</Badge>
                  </div>
                </div>

                <CardContent className="p-4">
                  <h3 className="font-bold text-lg mb-2 line-clamp-2 text-gray-900">{video.title}</h3>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span>{video.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      <span>{video.views} views</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="h-3 w-3" />
                    <span>{video.date}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="flex justify-center mt-12">
            <Button className="bg-red-600 hover:bg-red-700 text-white rounded-full px-8">और वीडियो लोड करें</Button>
          </div>
        </div>
      </section>

      <WhatsAppCTA />
    </div>
  )
}
