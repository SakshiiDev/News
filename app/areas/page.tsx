"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Users, TrendingUp, Calendar } from "lucide-react"
import { WhatsAppCTA } from "@/components/whatsapp-cta"

export default function AreasPage() {
  const [selectedArea, setSelectedArea] = useState<string | null>(null)

  const areas = [
    {
      name: "जानसठ",
      slug: "jansath",
      population: "45,000+",
      newsCount: 89,
      image: "/placeholder.svg?height=300&width=400",
      description: "मुज़फ्फरनगर का प्रमुख कृषि केंद्र",
      recentNews: ["किसानों का प्रदर्शन जारी", "नई शिक्षा नीति का क्रियान्वयन", "स्वास्थ्य केंद्र का विस्तार"],
    },
    {
      name: "बुढाना",
      slug: "budhana",
      population: "38,000+",
      newsCount: 67,
      image: "/placeholder.svg?height=300&width=400",
      description: "ऐतिहासिक और सांस्कृतिक महत्व का शहर",
      recentNews: ["नया औद्योगिक क्षेत्र स्थापित", "सांस्कृतिक कार्यक्रम का आयोजन", "डिजिटल शिक्षा की शुरुआत"],
    },
    {
      name: "पुरकाज़ी",
      slug: "purkazi",
      population: "32,000+",
      newsCount: 54,
      image: "/placeholder.svg?height=300&width=400",
      description: "तेजी से विकसित होता व्यापारिक केंद्र",
      recentNews: ["सड़क निर्माण कार्य शुरू", "युवा रोजगार मेला", "नई बस सेवा शुरू"],
    },
    {
      name: "खतौली",
      slug: "khatauli",
      population: "42,000+",
      newsCount: 73,
      image: "/placeholder.svg?height=300&width=400",
      description: "शिक्षा और स्वास्थ्य सेवाओं का केंद्र",
      recentNews: ["शिक्षा मेला का आयोजन", "नया अस्पताल खुला", "कृषि तकनीक प्रशिक्षण"],
    },
    {
      name: "चरथावल",
      slug: "charthwal",
      population: "28,000+",
      newsCount: 41,
      image: "/placeholder.svg?height=300&width=400",
      description: "शांत और हरित वातावरण वाला क्षेत्र",
      recentNews: ["पर्यावरण संरक्षण अभियान", "सड़क निर्माण की प्रगति", "स्वच्छता अभियान शुरू"],
    },
    {
      name: "मोरना",
      slug: "morna",
      population: "25,000+",
      newsCount: 36,
      image: "/placeholder.svg?height=300&width=400",
      description: "कृषि और पशुपालन का मुख्य केंद्र",
      recentNews: ["पशु चिकित्सा शिविर", "सांस्कृतिक कार्यक्रम", "नई सिंचाई योजना"],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-green-50 to-green-100 py-12">
        <div className="container px-4 mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-green-900 mb-4">मुज़फ्फरनगर के क्षेत्र</h1>
          <p className="text-lg text-green-700 max-w-2xl mx-auto">अपने क्षेत्र की खबरें देखें और स्थानीय विकास से जुड़े रहें।</p>
        </div>
      </section>

      {/* Area Selection */}
      <section className="py-8 bg-white border-b">
        <div className="container px-4 mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            <Button
              variant={selectedArea === null ? "default" : "outline"}
              onClick={() => setSelectedArea(null)}
              className="rounded-full"
            >
              सभी क्षेत्र
            </Button>
            {areas.map((area) => (
              <Button
                key={area.slug}
                variant={selectedArea === area.slug ? "default" : "outline"}
                onClick={() => setSelectedArea(area.slug)}
                className="rounded-full"
              >
                {area.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Areas Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas
              .filter((area) => selectedArea === null || area.slug === selectedArea)
              .map((area) => (
                <Link key={area.slug} href={`/areas/${area.slug}`}>
                  <Card className="h-full hover:shadow-xl transition-all duration-300 overflow-hidden group bg-white">
                    <div className="relative h-48">
                      <Image
                        src={area.image || "/placeholder.svg"}
                        alt={area.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
                        <h3 className="text-white font-bold text-xl">{area.name}</h3>
                        <p className="text-white/80 text-sm">{area.description}</p>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-blue-600 mb-1">
                            <Users className="h-4 w-4" />
                            <span className="font-bold">{area.population}</span>
                          </div>
                          <span className="text-xs text-gray-500">जनसंख्या</span>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-green-600 mb-1">
                            <TrendingUp className="h-4 w-4" />
                            <span className="font-bold">{area.newsCount}</span>
                          </div>
                          <span className="text-xs text-gray-500">समाचार</span>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          हाल की खबरें
                        </h4>
                        <ul className="space-y-1">
                          {area.recentNews.map((news, index) => (
                            <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                              <span className="w-1 h-1 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                              {news}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <Badge className="bg-green-100 text-green-700 w-full justify-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          विस्तार से देखें
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-white">
        <div className="container px-4 mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">मुज़फ्फरनगर के आंकड़े</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">6</div>
              <div className="text-gray-600">प्रमुख क्षेत्र</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">2.1L+</div>
              <div className="text-gray-600">कुल जनसंख्या</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600 mb-2">360+</div>
              <div className="text-gray-600">कुल समाचार</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-gray-600">लाइव कवरेज</div>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppCTA />
    </div>
  )
}
