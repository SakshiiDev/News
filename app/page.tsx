import HeroBanner from "@/components/hero-banner"
import { BreakingNewsTicker } from "@/components/breaking-news-ticker"
import { NewsCategories } from "@/components/news-categories"
import { NationalNews } from "@/components/national-news"
import { VideoSection } from "@/components/video-section"
import { FeaturedNews } from "@/components/featured-news"
import { LocalUpdates } from "@/components/local-updates"
import { AnimatedSection } from "@/components/animated-section"
import Image from "next/image"
import { ArrowRight, ChevronRight, MapPin, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BlogCard } from "@/components/blog-card"
import { SidebarWidget } from "@/components/sidebar-widget"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { WhatsAppCTA } from "@/components/whatsapp-cta"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <HeroBanner />

      {/* Breaking News Ticker */}
      <BreakingNewsTicker />

      {/* Featured News */}
      <AnimatedSection className="py-8 md:py-12 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="flex items-center mb-8">
            <div className="w-1 h-8 bg-sky-600 mr-4"></div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">प्रमुख समाचार</h2>
          </div>
          <FeaturedNews />
        </div>
      </AnimatedSection>

      {/* News Categories */}
      <AnimatedSection className="py-8 md:py-12 bg-white">
        <div className="container px-4 mx-auto">
          <div className="flex items-center mb-8">
            <div className="w-1 h-8 bg-sky-600 mr-4"></div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">श्रेणियाँ</h2>
          </div>
          <NewsCategories />
        </div>
      </AnimatedSection>

      {/* Latest Blogs */}
      <section className="py-8 bg-gray-50">
        <div className="container px-4 mx-auto">
          <h2 className="text-2xl font-bold text-sky-900 mb-6">नवीनतम समाचार</h2>

          <Tabs defaultValue="all" className="mb-8">
            <TabsList className="bg-white border border-gray-200 rounded-full p-1 w-full max-w-md mx-auto">
              <TabsTrigger value="all" className="rounded-full">
                सभी
              </TabsTrigger>
              <TabsTrigger value="jansath" className="rounded-full">
                जानसठ
              </TabsTrigger>
              <TabsTrigger value="budhana" className="rounded-full">
                बुढाना
              </TabsTrigger>
              <TabsTrigger value="khatauli" className="rounded-full">
                खतौली
              </TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: "जानसठ में नई शिक्षा नीति का सफल क्रियान्वयन",
                    excerpt: "जानसठ क्षेत्र के स्कूलों में नई शिक्षा नीति का सफलतापूर्वक क्रियान्वयन किया जा रहा है।",
                    image: "/placeholder.svg?height=200&width=400",
                    location: "जानसठ",
                    category: "शिक्षा",
                    date: "10 जून, 2025",
                  },
                  {
                    title: "बुढाना में नया औद्योगिक क्षेत्र स्थापित",
                    excerpt: "बुढाना में नए औद्योगिक क्षेत्र की स्थापना से हजारों युवाओं को रोजगार मिलने की उम्मीद है।",
                    image: "/placeholder.svg?height=200&width=400",
                    location: "बुढाना",
                    category: "व्यापार",
                    date: "8 जून, 2025",
                  },
                  {
                    title: "खतौली में किसानों के लिए नई योजना का शुभारंभ",
                    excerpt: "खतौली के किसानों के लिए सरकार द्वारा नई योजना का शुभारंभ किया गया है।",
                    image: "/placeholder.svg?height=200&width=400",
                    location: "खतौली",
                    category: "कृषि",
                    date: "7 जून, 2025",
                  },
                  {
                    title: "चरथावल में सांस्कृतिक कार्यक्रम का आयोजन",
                    excerpt: "चरथावल में स्थानीय कलाकारों द्वारा एक भव्य सांस्कृतिक कार्यक्रम का आयोजन किया गया।",
                    image: "/placeholder.svg?height=200&width=400",
                    location: "चरथावल",
                    category: "संस्कृति",
                    date: "5 जून, 2025",
                  },
                  {
                    title: "मोरना में नई स्वास्थ्य सुविधा का उद्घाटन",
                    excerpt: "मोरना में अत्याधुनिक स्वास्थ्य सुविधा का उद्घाटन किया गया।",
                    image: "/placeholder.svg?height=200&width=400",
                    location: "मोरना",
                    category: "स्वास्थ्य",
                    date: "3 जून, 2025",
                  },
                  {
                    title: "पुरकाज़ी में सड़क निर्माण कार्य तेज़",
                    excerpt: "पुरकाज़ी में सड़क निर्माण कार्य तेज़ी से चल रहा है, जिससे यातायात सुविधा में सुधार होगा।",
                    image: "/placeholder.svg?height=200&width=400",
                    location: "पुरकाज़ी",
                    category: "विकास",
                    date: "1 जून, 2025",
                  },
                ].map((blog, index) => (
                  <BlogCard key={index} blog={blog} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="jansath" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: "जानसठ में नई शिक्षा नीति का सफल क्रियान्वयन",
                    excerpt: "जानसठ क्षेत्र के स्कूलों में नई शिक्षा नीति का सफलतापूर्वक क्रियान्वयन किया जा रहा है।",
                    image: "/placeholder.svg?height=200&width=400",
                    location: "जानसठ",
                    category: "शिक्षा",
                    date: "10 जून, 2025",
                  },
                  {
                    title: "जानसठ में किसानों की फसल बीमा योजना शुरू",
                    excerpt: "जानसठ के किसानों के लिए फसल बीमा योजना का शुभारंभ किया गया।",
                    image: "/placeholder.svg?height=200&width=400",
                    location: "जानसठ",
                    category: "कृषि",
                    date: "5 जून, 2025",
                  },
                ].map((blog, index) => (
                  <BlogCard key={index} blog={blog} />
                ))}
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-center mt-8">
            <Button
              variant="outline"
              className="rounded-full border-sky-200 text-sky-700 hover:bg-sky-50 hover:text-sky-800 flex items-center gap-2"
            >
              और समाचार देखें <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Local Updates */}
      <AnimatedSection className="py-8 md:py-12 bg-white">
        <div className="container px-4 mx-auto">
          <div className="flex items-center mb-8">
            <div className="w-1 h-8 bg-sky-600 mr-4"></div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">स्थानीय अपडेट</h2>
          </div>
          <LocalUpdates />
        </div>
      </AnimatedSection>

      {/* Video Section */}
      <AnimatedSection className="py-8 md:py-12 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="flex items-center mb-8">
            <div className="w-1 h-8 bg-red-600 mr-4"></div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
              <span className="inline-block w-3 h-3 bg-red-600 rounded-full animate-pulse"></span>
              वीडियो रिपोर्ट्स
            </h2>
          </div>
          <VideoSection />
        </div>
      </AnimatedSection>

      {/* National News */}
      <AnimatedSection className="py-8 md:py-12 bg-blue-50">
        <div className="container px-4 mx-auto">
          <div className="flex items-center mb-8">
            <div className="w-1 h-8 bg-blue-600 mr-4"></div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
              <span className="inline-block w-6 h-4 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-sm"></span>
              राष्ट्रीय समाचार
            </h2>
          </div>
          <NationalNews />
        </div>
      </AnimatedSection>

      {/* Main Content with Sidebar */}
      <section className="py-12 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content - 2/3 width */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-sky-900 mb-6 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-amber-500" /> लोकप्रिय समाचार
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "मुज़फ्फरनगर में बाढ़ की स्थिति पर विशेष रिपोर्ट",
                      excerpt: "मुज़फ्फरनगर जिले के कई क्षेत्रों में बाढ़ की स्थिति पर विशेष रिपोर्ट।",
                      image: "/placeholder.svg?height=200&width=400",
                      location: "मुज़फ्फरनगर",
                      category: "विशेष रिपोर्ट",
                      date: "9 जून, 2025",
                    },
                    {
                      title: "स्थानीय कलाकारों को मिला राष्ट्रीय पुरस्कार",
                      excerpt: "जानसठ के स्थानीय कलाकारों को उनकी कला के लिए राष्ट्रीय पुरस्कार से सम्मानित किया गया।",
                      image: "/placeholder.svg?height=200&width=400",
                      location: "जानसठ",
                      category: "कला",
                      date: "6 जून, 2025",
                    },
                  ].map((blog, index) => (
                    <BlogCard key={index} blog={blog} />
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-sky-900 mb-6">विशेष कवरेज</h2>
                <Card className="overflow-hidden shadow-lg">
                  <div className="relative">
                    <Image
                      src="/placeholder.svg?height=400&width=800"
                      alt="विशेष कवरेज"
                      width={800}
                      height={400}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                      <Badge className="mb-2 bg-amber-500 hover:bg-amber-600 w-fit">विशेष रिपोर्ट</Badge>
                      <h3 className="text-xl md:text-2xl font-bold text-white">
                        मुज़फ्फरनगर के विकास की नई कहानी: एक विशेष रिपोर्ट
                      </h3>
                      <p className="text-white/80 mt-2">
                        मुज़फ्फरनगर जिले के विकास की नई कहानी पर एक विस्तृत रिपोर्ट, जिसमें क्षेत्र के बदलते परिदृश्य का विश्लेषण किया गया
                        है।
                      </p>
                      <div className="flex items-center gap-2 mt-3">
                        <MapPin className="h-4 w-4 text-white/80" />
                        <span className="text-white/80 text-sm">मुज़फ्फरनगर</span>
                      </div>
                    </div>
                  </div>
                  <CardFooter className="bg-white p-4 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Image
                        src="/placeholder.svg?height=40&width=40"
                        alt="Author"
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                      <div>
                        <p className="text-sm font-medium">राजेश शर्मा</p>
                        <p className="text-xs text-gray-500">4 जून, 2025</p>
                      </div>
                    </div>
                    <Button variant="ghost" className="text-sky-600 hover:text-sky-800 hover:bg-sky-50">
                      पूरा पढ़ें <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>

            {/* Sidebar - 1/3 width */}
            <div className="space-y-8">
              {/* Trending Areas Widget */}
              <SidebarWidget title="लोकप्रिय क्षेत्र">
                <div className="flex flex-wrap gap-2">
                  {["जानसठ", "बुढाना", "पुरकाज़ी", "खतौली", "चरथावल", "मोरना", "शाहपुर"].map((area) => (
                    <Badge
                      key={area}
                      variant="outline"
                      className="bg-white hover:bg-sky-50 text-sky-700 border-sky-200"
                    >
                      {area}
                    </Badge>
                  ))}
                </div>
              </SidebarWidget>

              {/* Hot Topics Widget */}
              <SidebarWidget title="हॉट टॉपिक्स">
                <div className="space-y-4">
                  {[
                    { topic: "शिक्षा सुधार", count: 24 },
                    { topic: "कृषि विकास", count: 18 },
                    { topic: "स्वास्थ्य सेवाएं", count: 15 },
                    { topic: "रोजगार अवसर", count: 12 },
                    { topic: "पर्यावरण संरक्षण", count: 9 },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="bg-sky-100 text-sky-700 w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium">
                          {index + 1}
                        </span>
                        <span className="text-gray-700">{item.topic}</span>
                      </div>
                      <Badge variant="secondary" className="bg-gray-100">
                        {item.count}
                      </Badge>
                    </div>
                  ))}
                </div>
              </SidebarWidget>

              {/* Newsletter Signup */}
              <NewsletterSignup />

              {/* Ad Banner */}
              <div className="border border-gray-200 rounded-lg overflow-hidden bg-gradient-to-r from-amber-50 to-amber-100 p-4">
                <p className="text-xs text-gray-500 mb-2">विज्ञापन</p>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <h4 className="font-bold text-amber-800">अपने व्यापार का प्रचार करें</h4>
                    <p className="text-sm text-amber-700 mt-1">
                      Muzaffarnagar Live पर अपने स्थानीय व्यापार का प्रचार करें और अधिक ग्राहक पाएं।
                    </p>
                    <Button size="sm" className="mt-3 bg-amber-500 hover:bg-amber-600">
                      अभी संपर्क करें
                    </Button>
                  </div>
                  <div className="flex-shrink-0">
                    <Image
                      src="/placeholder.svg?height=80&width=80"
                      alt="Advertisement"
                      width={80}
                      height={80}
                      className="rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <WhatsAppCTA />
    </div>
  )
}
