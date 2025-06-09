import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GavelIcon, BookOpen, Leaf, Music, Users, AlertTriangle, Heart, Building, Briefcase } from "lucide-react"
import { WhatsAppCTA } from "@/components/whatsapp-cta"

export default function CategoriesPage() {
  const categories = [
    {
      name: "राजनीति",
      icon: <GavelIcon className="h-12 w-12" />,
      href: "/categories/politics",
      color: "bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100",
      count: 45,
      description: "स्थानीय और राष्ट्रीय राजनीति की खबरें",
    },
    {
      name: "अपराध",
      icon: <AlertTriangle className="h-12 w-12" />,
      href: "/categories/crime",
      color: "bg-red-50 text-red-600 border-red-200 hover:bg-red-100",
      count: 32,
      description: "कानून व्यवस्था और अपराध की रिपोर्ट्स",
    },
    {
      name: "शिक्षा",
      icon: <BookOpen className="h-12 w-12" />,
      href: "/categories/education",
      color: "bg-green-50 text-green-600 border-green-200 hover:bg-green-100",
      count: 67,
      description: "शिक्षा क्षेत्र की नवीनतम जानकारी",
    },
    {
      name: "कृषि",
      icon: <Leaf className="h-12 w-12" />,
      href: "/categories/agriculture",
      color: "bg-yellow-50 text-yellow-600 border-yellow-200 hover:bg-yellow-100",
      count: 89,
      description: "किसानों और कृषि से जुड़ी खबरें",
    },
    {
      name: "स्वास्थ्य",
      icon: <Heart className="h-12 w-12" />,
      href: "/categories/health",
      color: "bg-pink-50 text-pink-600 border-pink-200 hover:bg-pink-100",
      count: 54,
      description: "स्वास्थ्य सेवाओं और चिकित्सा की खबरें",
    },
    {
      name: "सांस्कृतिक आयोजन",
      icon: <Music className="h-12 w-12" />,
      href: "/categories/culture",
      color: "bg-purple-50 text-purple-600 border-purple-200 hover:bg-purple-100",
      count: 28,
      description: "सांस्कृतिक कार्यक्रम और त्योहार",
    },
    {
      name: "युवा समाचार",
      icon: <Users className="h-12 w-12" />,
      href: "/categories/youth",
      color: "bg-indigo-50 text-indigo-600 border-indigo-200 hover:bg-indigo-100",
      count: 41,
      description: "युवाओं से जुड़े मुद्दे और अवसर",
    },
    {
      name: "विकास",
      icon: <Building className="h-12 w-12" />,
      href: "/categories/development",
      color: "bg-teal-50 text-teal-600 border-teal-200 hover:bg-teal-100",
      count: 73,
      description: "इन्फ्रास्ट्रक्चर और विकास परियोजनाएं",
    },
    {
      name: "व्यापार",
      icon: <Briefcase className="h-12 w-12" />,
      href: "/categories/business",
      color: "bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100",
      count: 36,
      description: "व्यापार और उद्योग की खबरें",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-50 to-blue-100 py-12">
        <div className="container px-4 mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-blue-900 mb-4">समाचार श्रेणियाँ</h1>
          <p className="text-lg text-blue-700 max-w-2xl mx-auto">अपनी रुचि के अनुसार समाचार श्रेणी चुनें और अपडेट रहें।</p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link key={category.name} href={category.href}>
                <Card
                  className={`h-full border-2 hover:shadow-xl transition-all duration-300 overflow-hidden group ${category.color}`}
                >
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 group-hover:scale-110 transition-transform duration-300 flex justify-center">
                      {category.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                    <p className="text-sm opacity-80 mb-4">{category.description}</p>
                    <Badge variant="secondary" className="bg-white/50">
                      {category.count} समाचार
                    </Badge>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-12 bg-white">
        <div className="container px-4 mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">लोकप्रिय श्रेणियाँ</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.slice(0, 3).map((category) => (
              <Card key={category.name} className="overflow-hidden">
                <div className="relative h-48">
                  <Image
                    src={`/placeholder.svg?height=200&width=400&query=${category.name}`}
                    alt={category.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
                    <h3 className="text-white font-bold text-lg">{category.name}</h3>
                    <p className="text-white/80 text-sm">{category.count} समाचार उपलब्ध</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppCTA />
    </div>
  )
}
