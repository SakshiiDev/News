import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Calendar, Facebook, Instagram, MapPin, Share2, PhoneIcon as WhatsappIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { BlogCard } from "@/components/blog-card"
import { WhatsAppCTA } from "@/components/whatsapp-cta"

export default function BlogPage({ params }: { params: { slug: string } }) {
  // This would normally be fetched from a database or CMS
  const blog = {
    title: "मऊ में नई शिक्षा नीति का सफल क्रियान्वयन",
    excerpt: "मऊ जिले के स्कूलों में नई शिक्षा नीति का सफलतापूर्वक क्रियान्वयन किया जा रहा है।",
    content: `
      <p>मऊ जिले के स्कूलों में नई शिक्षा नीति का सफलतापूर्वक क्रियान्वयन किया जा रहा है। यह नीति शिक्षा के क्षेत्र में एक महत्वपूर्ण बदलाव लाने वाली है।</p>
      
      <h2>नई शिक्षा नीति के प्रमुख बिंदु</h2>
      
      <p>नई शिक्षा नीति के अंतर्गत, छात्रों को अधिक व्यावहारिक ज्ञान देने पर जोर दिया जा रहा है। इसके साथ ही, स्थानीय भाषाओं में शिक्षा देने की व्यवस्था भी की गई है।</p>
      
      <p>मऊ के जिला शिक्षा अधिकारी के अनुसार, "नई शिक्षा नीति का उद्देश्य छात्रों को सिर्फ किताबी ज्ञान ही नहीं, बल्कि व्यावहारिक ज्ञान भी देना है, जिससे वे भविष्य में अपने कौशल का बेहतर उपयोग कर सकें।"</p>
      
      <h2>स्कूलों में किए गए बदलाव</h2>
      
      <p>नई शिक्षा नीति के अनुसार, मऊ के स्कूलों में कई बदलाव किए गए हैं। इनमें शामिल हैं:</p>
      
      <ul>
        <li>डिजिटल शिक्षा पर जोर</li>
        <li>व्यावहारिक प्रशिक्षण</li>
        <li>स्थानीय भाषाओं में शिक्षा</li>
        <li>कौशल विकास कार्यक्रम</li>
      </ul>
      
      <p>इन बदलावों के सकारात्मक परिणाम देखने को मिल रहे हैं। छात्रों की रुचि पढ़ाई में बढ़ी है और उनका समग्र विकास हो रहा है।</p>
      
      <h2>अभिभावकों और छात्रों की प्रतिक्रिया</h2>
      
      <p>अभिभावकों और छात्रों की प्रतिक्रिया भी सकारात्मक रही है। एक अभिभावक के अनुसार, "मेरे बच्चे की पढ़ाई में रुचि बढ़ी है और वह अब अधिक आत्मविश्वास से भरा हुआ है।"</p>
      
      <p>एक छात्र ने कहा, "नई शिक्षा पद्धति से हमें अपनी रुचि के अनुसार विषय चुनने की स्वतंत्रता मिली है, जिससे हम अपने पसंदीदा क्षेत्र में आगे बढ़ सकते हैं।"</p>
      
      <h2>भविष्य की योजनाएं</h2>
      
      <p>जिला प्रशासन की योजना है कि आने वाले समय में और भी स्कूलों में नई शिक्षा नीति को लागू किया जाए। इसके लिए शिक्षकों को प्रशिक्षित किया जा रहा है और आवश्यक संसाधन जुटाए जा रहे हैं।</p>
      
      <p>नई शिक्षा नीति के सफल क्रियान्वयन से मऊ जिले के शैक्षिक स्तर में सुधार होने की उम्मीद है।</p>
    `,
    image: "/placeholder.svg?height=400&width=800",
    location: "मऊ",
    category: "शिक्षा",
    date: "10 जून, 2025",
    author: {
      name: "अमित कुमार",
      image: "/placeholder.svg?height=80&width=80",
      bio: "शिक्षा और सामाजिक मुद्दों पर लिखने वाले वरिष्ठ पत्रकार",
    },
    relatedBlogs: [
      {
        title: "मिर्ज़ापुर के स्कूलों में डिजिटल शिक्षा का बढ़ता प्रभाव",
        excerpt: "मिर्ज़ापुर के स्कूलों में डिजिटल शिक्षा के माध्यम से छात्रों का ज्ञान बढ़ रहा है।",
        image: "/placeholder.svg?height=200&width=400",
        location: "मिर्ज़ापुर",
        category: "शिक्षा",
        date: "8 जून, 2025",
      },
      {
        title: "बलिया में शिक्षकों के लिए प्रशिक्षण कार्यक्रम",
        excerpt: "बलिया में शिक्षकों के लिए नई शिक्षा नीति पर आधारित प्रशिक्षण कार्यक्रम का आयोजन।",
        image: "/placeholder.svg?height=200&width=400",
        location: "बलिया",
        category: "शिक्षा",
        date: "6 जून, 2025",
      },
      {
        title: "पूर्वांचल में शिक्षा के क्षेत्र में नए प्रयोग",
        excerpt: "पूर्वांचल के स्कूलों में शिक्षा के क्षेत्र में किए जा रहे नए प्रयोगों की जानकारी।",
        image: "/placeholder.svg?height=200&width=400",
        location: "पूर्वांचल",
        category: "शिक्षा",
        date: "4 जून, 2025",
      },
    ],
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Blog Header */}
      <section className="relative">
        <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
          <Image src={blog.image || "/placeholder.svg"} alt={blog.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30 flex flex-col justify-end p-6 md:p-12">
            <div className="container mx-auto">
              <Link
                href="/blogs"
                className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" /> सभी समाचार
              </Link>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge className="bg-sky-600 hover:bg-sky-700">{blog.category}</Badge>
                <div className="flex items-center gap-1 bg-white/20 text-white px-2 py-1 rounded-full text-xs">
                  <MapPin className="h-3 w-3" />
                  {blog.location}
                </div>
              </div>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white max-w-4xl">{blog.title}</h1>
              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-2">
                  <Image
                    src={blog.author.image || "/placeholder.svg"}
                    alt={blog.author.name}
                    width={40}
                    height={40}
                    className="rounded-full border-2 border-white"
                  />
                  <span className="text-white">{blog.author.name}</span>
                </div>
                <div className="flex items-center gap-1 text-white/80">
                  <Calendar className="h-4 w-4" />
                  <span>{blog.date}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-8 md:py-12">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="prose prose-lg max-w-none prose-headings:text-sky-900 prose-a:text-sky-600 prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg">
                <div dangerouslySetInnerHTML={{ __html: blog.content }} />
              </div>

              {/* Tags */}
              <div className="mt-8">
                <h3 className="text-lg font-medium mb-2">टैग्स</h3>
                <div className="flex flex-wrap gap-2">
                  {["शिक्षा", "मऊ", "नई शिक्षा नीति", "स्कूल", "विकास"].map((tag) => (
                    <Badge key={tag} variant="outline" className="bg-white hover:bg-sky-50 text-sky-700 border-sky-200">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Author Bio */}
              <div className="mt-8 bg-sky-50 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <Image
                    src={blog.author.image || "/placeholder.svg"}
                    alt={blog.author.name}
                    width={80}
                    height={80}
                    className="rounded-full"
                  />
                  <div>
                    <h3 className="text-lg font-bold">{blog.author.name}</h3>
                    <p className="text-gray-600 mt-1">{blog.author.bio}</p>
                  </div>
                </div>
              </div>

              {/* Related Blogs */}
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-sky-900 mb-6">संबंधित समाचार</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {blog.relatedBlogs.map((relatedBlog, index) => (
                    <BlogCard key={index} blog={relatedBlog} />
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Share Buttons */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                    <Share2 className="h-5 w-5 text-sky-600" /> शेयर करें
                  </h3>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full bg-green-50 border-green-200 text-green-600 hover:bg-green-100 hover:text-green-700"
                    >
                      <WhatsappIcon className="h-5 w-5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-100 hover:text-blue-700"
                    >
                      <Facebook className="h-5 w-5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full bg-pink-50 border-pink-200 text-pink-600 hover:bg-pink-100 hover:text-pink-700"
                    >
                      <Instagram className="h-5 w-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Popular in Category */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-medium mb-4">{blog.category} में लोकप्रिय</h3>
                  <div className="space-y-4">
                    {[
                      {
                        title: "पूर्वांचल के स्कूलों में डिजिटल शिक्षा का बढ़ता प्रभाव",
                        date: "5 जून, 2025",
                        image: "/placeholder.svg?height=60&width=60",
                      },
                      {
                        title: "ग्रामीण क्षेत्रों में शिक्षा की गुणवत्ता में सुधार के लिए नए प्रयास",
                        date: "3 जून, 2025",
                        image: "/placeholder.svg?height=60&width=60",
                      },
                      {
                        title: "छात्रों के लिए नए कौशल विकास कार्यक्रम की शुरुआत",
                        date: "1 जून, 2025",
                        image: "/placeholder.svg?height=60&width=60",
                      },
                    ].map((item, index) => (
                      <div key={index} className="flex gap-3">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.title}
                          width={60}
                          height={60}
                          className="rounded-md object-cover"
                        />
                        <div>
                          <h4 className="font-medium text-sm line-clamp-2">{item.title}</h4>
                          <p className="text-xs text-gray-500 mt-1">{item.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Subscribe Card */}
              <Card className="bg-gradient-to-br from-sky-50 to-sky-100 border-sky-200">
                <CardContent className="p-6">
                  <h3 className="text-lg font-medium text-sky-900 mb-2">अपडेट पाएं</h3>
                  <p className="text-sm text-sky-700 mb-4">अपने क्षेत्र की ताज़ा खबरें सीधे अपने ईमेल पर पाएं।</p>
                  <div className="space-y-2">
                    <input
                      type="email"
                      placeholder="आपका ईमेल"
                      className="w-full px-3 py-2 border border-sky-200 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                    <Button className="w-full bg-sky-600 hover:bg-sky-700">सब्सक्राइब करें</Button>
                  </div>
                </CardContent>
              </Card>

              {/* Ad Banner */}
              <div className="border border-gray-200 rounded-lg overflow-hidden bg-gradient-to-r from-amber-50 to-amber-100 p-4">
                <p className="text-xs text-gray-500 mb-2">विज्ञापन</p>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <h4 className="font-bold text-amber-800">अपने व्यापार का प्रचार करें</h4>
                    <p className="text-sm text-amber-700 mt-1">
                      MeraArea.com पर अपने स्थानीय व्यापार का प्रचार करें और अधिक ग्राहक पाएं।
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

      {/* Floating Share Buttons */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-2">
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-white border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-700 shadow-md"
        >
          <Share2 className="h-5 w-5" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-white border-gray-200 text-green-600 hover:bg-green-50 hover:text-green-700 shadow-md"
        >
          <WhatsappIcon className="h-5 w-5" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-white border-gray-200 text-blue-600 hover:bg-blue-50 hover:text-blue-700 shadow-md"
        >
          <Facebook className="h-5 w-5" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-white border-gray-200 text-pink-600 hover:bg-pink-50 hover:text-pink-700 shadow-md"
        >
          <Instagram className="h-5 w-5" />
        </Button>
      </div>

      {/* WhatsApp CTA */}
      <WhatsAppCTA />
    </div>
  )
}
