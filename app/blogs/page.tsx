import Link from "next/link"
import Image from "next/image"
import { ChevronDown, Filter, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BlogCard } from "@/components/blog-card"
import { WhatsAppCTA } from "@/components/whatsapp-cta"

export default function BlogsPage() {
  // This would normally be fetched from a database or CMS
  const blogs = [
    {
      title: "मऊ में नई शिक्षा नीति का सफल क्रियान्वयन",
      excerpt: "मऊ जिले के स्कूलों में नई शिक्षा नीति का सफलतापूर्वक क्रियान्वयन किया जा रहा है।",
      image: "/placeholder.svg?height=200&width=400",
      location: "मऊ",
      category: "शिक्षा",
      date: "10 जून, 2025",
    },
    {
      title: "मिर्ज़ापुर में नया औद्योगिक क्षेत्र स्थापित",
      excerpt: "मिर्ज़ापुर में नए औद्योगिक क्षेत्र की स्थापना से हजारों युवाओं को रोजगार मिलने की उम्मीद है।",
      image: "/placeholder.svg?height=200&width=400",
      location: "मिर्ज़ापुर",
      category: "व्यापार",
      date: "8 जून, 2025",
    },
    {
      title: "बलिया में किसानों के लिए नई योजना का शुभारंभ",
      excerpt: "बलिया के किसानों के लिए सरकार द्वारा नई योजना का शुभारंभ किया गया है।",
      image: "/placeholder.svg?height=200&width=400",
      location: "बलिया",
      category: "कृषि",
      date: "7 जून, 2025",
    },
    {
      title: "मऊ में सांस्कृतिक कार्यक्रम का आयोजन",
      excerpt: "मऊ में स्थानीय कलाकारों द्वारा एक भव्य सांस्कृतिक कार्यक्रम का आयोजन किया गया।",
      image: "/placeholder.svg?height=200&width=400",
      location: "मऊ",
      category: "संस्कृति",
      date: "5 जून, 2025",
    },
    {
      title: "मिर्ज़ापुर में नई स्वास्थ्य सुविधा का उद्घाटन",
      excerpt: "मिर्ज़ापुर में अत्याधुनिक स्वास्थ्य सुविधा का उद्घाटन किया गया।",
      image: "/placeholder.svg?height=200&width=400",
      location: "मिर्ज़ापुर",
      category: "स्वास्थ्य",
      date: "3 जून, 2025",
    },
    {
      title: "बलिया में सड़क निर्माण कार्य तेज़",
      excerpt: "बलिया में सड़क निर्माण कार्य तेज़ी से चल रहा है, जिससे यातायात सुविधा में सुधार होगा।",
      image: "/placeholder.svg?height=200&width=400",
      location: "बलिया",
      category: "विकास",
      date: "1 जून, 2025",
    },
    {
      title: "पूर्वांचल में बाढ़ की स्थिति पर विशेष रिपोर्ट",
      excerpt: "पूर्वांचल के कई जिलों में बाढ़ की स्थिति पर विशेष रिपोर्ट।",
      image: "/placeholder.svg?height=200&width=400",
      location: "पूर्वांचल",
      category: "विशेष रिपोर्ट",
      date: "9 जून, 2025",
    },
    {
      title: "स्थानीय कलाकारों को मिला राष्ट्रीय पुरस्कार",
      excerpt: "मऊ के स्थानीय कलाकारों को उनकी कला के लिए राष्ट्रीय पुरस्कार से सम्मानित किया गया।",
      image: "/placeholder.svg?height=200&width=400",
      location: "मऊ",
      category: "कला",
      date: "6 जून, 2025",
    },
    {
      title: "मिर्ज़ापुर के स्कूलों में डिजिटल शिक्षा का बढ़ता प्रभाव",
      excerpt: "मिर्ज़ापुर के स्कूलों में डिजिटल शिक्षा के माध्यम से छात्रों का ज्ञान बढ़ रहा है।",
      image: "/placeholder.svg?height=200&width=400",
      location: "मिर्ज़ापुर",
      category: "शिक्षा",
      date: "8 जून, 2025",
    },
  ]

  const categories = ["सभी", "शिक्षा", "व्यापार", "कृषि", "संस्कृति", "स्वास्थ्य", "विकास", "विशेष रिपोर्ट", "कला"]
  const locations = ["सभी स्थान", "मऊ", "मिर्ज़ापुर", "बलिया", "पूर्वांचल", "गाज़ीपुर", "वाराणसी"]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-sky-50 to-white py-12">
        <div className="container px-4 mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-sky-900 mb-4">समाचार और ब्लॉग</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            पूर्वांचल के प्रमुख शहरों और क्षेत्रों से ताज़ा खबरें, विशेष रिपोर्ट और विश्लेषण।
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-white border-b">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:max-w-md">
              <Input
                type="text"
                placeholder="समाचार खोजें..."
                className="pl-10 pr-4 py-2 rounded-full border-gray-200 focus:border-sky-500"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3 items-center w-full md:w-auto">
              <div className="flex items-center gap-2">
                <Select>
                  <SelectTrigger className="w-[180px] border-gray-200">
                    <SelectValue placeholder="स्थान चुनें" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location.toLowerCase()}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Select>
                  <SelectTrigger className="w-[180px] border-gray-200">
                    <SelectValue placeholder="श्रेणी चुनें" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category.toLowerCase()}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Select>
                  <SelectTrigger className="w-[180px] border-gray-200">
                    <SelectValue placeholder="क्रमबद्ध करें" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="latest">नवीनतम</SelectItem>
                    <SelectItem value="oldest">पुराने</SelectItem>
                    <SelectItem value="popular">लोकप्रिय</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button variant="outline" className="border-gray-200 text-sky-700 hover:bg-sky-50 hover:text-sky-800">
                <Filter className="h-4 w-4 mr-2" /> फ़िल्टर करें
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* View Toggle */}
      <section className="py-6 bg-white">
        <div className="container px-4 mx-auto">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-sky-900">सभी समाचार</h2>
              <p className="text-sm text-gray-500">कुल {blogs.length} परिणाम</p>
            </div>

            <Tabs defaultValue="grid" className="w-[200px]">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="grid">ग्रिड</TabsTrigger>
                <TabsTrigger value="list">सूची</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Blog Listing */}
      <section className="py-8 bg-gray-50">
        <div className="container px-4 mx-auto">
          <Tabs defaultValue="grid" className="w-full">
            <TabsContent value="grid" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogs.map((blog, index) => (
                  <BlogCard key={index} blog={blog} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="list" className="mt-0">
              <div className="space-y-6">
                {blogs.map((blog, index) => (
                  <Card key={index} className="overflow-hidden">
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-1/3">
                        <Image
                          src={blog.image || "/placeholder.svg"}
                          alt={blog.title}
                          width={400}
                          height={200}
                          className="w-full h-48 md:h-full object-cover"
                        />
                      </div>
                      <div className="p-4 md:p-6 md:w-2/3">
                        <div className="flex flex-wrap gap-2 mb-2">
                          <Badge className="bg-sky-600 hover:bg-sky-700">{blog.category}</Badge>
                          <div className="flex items-center gap-1 text-gray-500 text-xs">
                            <Image src="/placeholder.svg?height=16&width=16" alt="Location" width={16} height={16} />
                            {blog.location}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold mb-2">{blog.title}</h3>
                        <p className="text-gray-600 mb-4">{blog.excerpt}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-500">{blog.date}</span>
                          <Button variant="link" className="text-sky-600 hover:text-sky-800 p-0">
                            पूरा पढ़ें
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Load More */}
          <div className="flex justify-center mt-12">
            <Button
              variant="outline"
              className="rounded-full border-sky-200 text-sky-700 hover:bg-sky-50 hover:text-sky-800 flex items-center gap-2"
            >
              और समाचार लोड करें <ChevronDown className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-white">
        <div className="container px-4 mx-auto">
          <h2 className="text-2xl font-bold text-sky-900 mb-6 text-center">श्रेणियां</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories
              .filter((cat) => cat !== "सभी")
              .map((category) => (
                <Link
                  key={category}
                  href={`/blogs?category=${category.toLowerCase()}`}
                  className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-200 hover:border-sky-200 hover:bg-sky-50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center mb-2">
                    <Image
                      src={`/placeholder.svg?height=24&width=24&query=${category} icon`}
                      alt={category}
                      width={24}
                      height={24}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{category}</span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <WhatsAppCTA />
    </div>
  )
}
