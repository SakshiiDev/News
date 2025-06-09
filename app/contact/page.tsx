"use client"

import type React from "react"
import { useState } from "react"
import { m } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  Users,
  CheckCircle,
  Facebook,
  Youtube,
  Instagram,
  Twitter,
} from "lucide-react"

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    subject: "",
    message: "",
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormState({
        name: "",
        phone: "",
        email: "",
        location: "",
        subject: "",
        message: "",
      })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "हमारा पता",
      details: ["मुज़फ्फरनगर, उत्तर प्रदेश", "भारत - 251001"],
      color: "text-blue-600 bg-blue-50",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "फोन नंबर",
      details: ["+91 98765 43210", "+91 87654 32109"],
      color: "text-green-600 bg-green-50",
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "ईमेल पता",
      details: ["contact@muzaffarnagarlive.com", "news@muzaffarnagarlive.com"],
      color: "text-red-600 bg-red-50",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "कार्य समय",
      details: ["सोमवार - शनिवार: 9:00 AM - 8:00 PM", "रविवार: 10:00 AM - 6:00 PM"],
      color: "text-purple-600 bg-purple-50",
    },
  ]

  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, name: "Facebook", color: "bg-blue-600 hover:bg-blue-700" },
    { icon: <Youtube className="h-5 w-5" />, name: "YouTube", color: "bg-red-600 hover:bg-red-700" },
    { icon: <Instagram className="h-5 w-5" />, name: "Instagram", color: "bg-pink-600 hover:bg-pink-700" },
    { icon: <Twitter className="h-5 w-5" />, name: "Twitter", color: "bg-sky-600 hover:bg-sky-700" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle, rgba(59,130,246,0.1) 1px, transparent 1px)`,
              backgroundSize: "30px 30px",
            }}
          ></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 mb-4 px-4 py-2 text-sm font-medium">
              📞 हमसे जुड़ें
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              हमसे <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">संपर्क</span>{" "}
              करें
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              आपके विचार, सुझाव और खबरें हमारे लिए महत्वपूर्ण हैं। हमसे जुड़ें और मुज़फ्फरनगर की आवाज़ बनें।
            </p>
          </m.div>

          {/* Quick Stats */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          >
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-blue-600">24/7</div>
              <div className="text-sm text-gray-500">उपलब्ध</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-green-600">1000+</div>
              <div className="text-sm text-gray-500">संदेश प्राप्त</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-red-600">50+</div>
              <div className="text-sm text-gray-500">दैनिक टिप्स</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-purple-600">100%</div>
              <div className="text-sm text-gray-500">प्रतिक्रिया दर</div>
            </div>
          </m.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form - 2/3 width */}
            <div className="lg:col-span-2">
              <m.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
                  <CardHeader className="pb-6">
                    <CardTitle className="text-2xl text-gray-900 flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-sky-500 rounded-lg flex items-center justify-center">
                        <MessageSquare className="h-5 w-5 text-white" />
                      </div>
                      अपना संदेश भेजें
                    </CardTitle>
                    <p className="text-gray-600">हम आपके संदेश का 24 घंटे के अंदर जवाब देते हैं।</p>
                  </CardHeader>
                  <CardContent>
                    {!isSubmitted ? (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                              पूरा नाम *
                            </label>
                            <Input
                              id="name"
                              name="name"
                              value={formState.name}
                              onChange={handleChange}
                              required
                              placeholder="आपका नाम लिखें"
                              className="border-gray-200 focus:border-blue-500 focus:ring-blue-500 h-12"
                            />
                          </div>
                          <div>
                            <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                              फ़ोन नंबर *
                            </label>
                            <Input
                              id="phone"
                              name="phone"
                              value={formState.phone}
                              onChange={handleChange}
                              required
                              placeholder="+91 98765 43210"
                              className="border-gray-200 focus:border-blue-500 focus:ring-blue-500 h-12"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                              ईमेल पता
                            </label>
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              value={formState.email}
                              onChange={handleChange}
                              placeholder="your@email.com"
                              className="border-gray-200 focus:border-blue-500 focus:ring-blue-500 h-12"
                            />
                          </div>
                          <div>
                            <label htmlFor="location" className="block text-sm font-semibold text-gray-700 mb-2">
                              आपका क्षेत्र *
                            </label>
                            <select
                              id="location"
                              name="location"
                              value={formState.location}
                              onChange={handleChange}
                              required
                              className="w-full h-12 px-3 border border-gray-200 rounded-md focus:border-blue-500 focus:ring-blue-500 bg-white"
                            >
                              <option value="">क्षेत्र चुनें</option>
                              <option value="jansath">जानसठ</option>
                              <option value="budhana">बुढाना</option>
                              <option value="purkazi">पुरकाज़ी</option>
                              <option value="khatauli">खतौली</option>
                              <option value="charthwal">चरथावल</option>
                              <option value="morna">मोरना</option>
                              <option value="other">अन्य</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                            विषय *
                          </label>
                          <select
                            id="subject"
                            name="subject"
                            value={formState.subject}
                            onChange={handleChange}
                            required
                            className="w-full h-12 px-3 border border-gray-200 rounded-md focus:border-blue-500 focus:ring-blue-500 bg-white"
                          >
                            <option value="">विषय चुनें</option>
                            <option value="news-tip">खबर की जानकारी</option>
                            <option value="complaint">शिकायत</option>
                            <option value="suggestion">सुझाव</option>
                            <option value="partnership">साझेदारी</option>
                            <option value="advertisement">विज्ञापन</option>
                            <option value="other">अन्य</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                            आपका संदेश *
                          </label>
                          <Textarea
                            id="message"
                            name="message"
                            value={formState.message}
                            onChange={handleChange}
                            rows={6}
                            required
                            placeholder="अपना संदेश विस्तार से लिखें..."
                            className="border-gray-200 focus:border-blue-500 focus:ring-blue-500 resize-none"
                          />
                        </div>

                        <Button
                          type="submit"
                          className="w-full bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white font-semibold py-3 h-12 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          <Send className="mr-2 h-5 w-5" />
                          संदेश भेजें
                        </Button>
                      </form>
                    ) : (
                      <m.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="text-center py-12"
                      >
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                          <CheckCircle className="h-10 w-10 text-green-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">संदेश भेज दिया गया!</h3>
                        <p className="text-gray-600 mb-4">धन्यवाद! आपका संदेश हमें मिल गया है। हम जल्द ही आपसे संपर्क करेंगे।</p>
                        <Badge className="bg-green-100 text-green-700">✅ सफलतापूर्वक भेजा गया</Badge>
                      </m.div>
                    )}
                  </CardContent>
                </Card>
              </m.div>
            </div>

            {/* Contact Info Sidebar - 1/3 width */}
            <div className="space-y-6">
              {/* Contact Information */}
              <m.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-4"
              >
                {contactInfo.map((info, index) => (
                  <Card key={index} className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${info.color}`}>
                          {info.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 mb-2">{info.title}</h3>
                          {info.details.map((detail, idx) => (
                            <p key={idx} className="text-gray-600 text-sm">
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </m.div>

              {/* Social Media */}
              <m.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      सोशल मीडिया पर फॉलो करें
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {socialLinks.map((social, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          className={`${social.color} text-white border-0 hover:scale-105 transition-transform duration-200`}
                        >
                          {social.icon}
                          <span className="ml-2 text-sm">{social.name}</span>
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </m.div>

              {/* Quick Tips */}
              <m.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-50 to-orange-50">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-amber-800 mb-4">💡 खबर भेजने के लिए टिप्स</h3>
                    <ul className="space-y-2 text-sm text-amber-700">
                      <li className="flex items-start gap-2">
                        <span className="w-1 h-1 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
                        फोटो या वीडियो के साथ भेजें
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1 h-1 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
                        सही जगह और समय बताएं
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1 h-1 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
                        अपना संपर्क नंबर दें
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1 h-1 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
                        सत्यापित जानकारी ही भेजें
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </m.div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">हमारा स्थान</h2>
            <p className="text-gray-600">मुज़फ्फरनगर में हमारे कार्यालय से मिलने आएं</p>
          </m.div>

          <Card className="overflow-hidden shadow-xl border-0">
            <div className="h-64 md:h-96 bg-gradient-to-br from-blue-100 to-sky-100 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">मुज़फ्फरनगर, उत्तर प्रदेश</h3>
                <p className="text-gray-600">Google Maps यहाँ लोड होगा</p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
