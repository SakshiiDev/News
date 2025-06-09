"use client"

import { m } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Send } from "lucide-react"

export default function HeroBanner() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-white py-16 md:py-20 overflow-hidden">
      {/* Simple Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(59,130,246,0.1) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Badge className="bg-red-100 text-red-700 hover:bg-red-200 mb-6 px-4 py-2 text-sm font-medium">
              🔴 LIVE • मुज़फ्फरनगर की #1 न्यूज़ साइट
            </Badge>
          </m.div>

          {/* Main Heading */}
          <m.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold leading-tight mb-6"
          >
            <span className="text-gray-900">मुज़फ्फरनगर की</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">सबसे तेज़ खबरें</span>
          </m.h1>

          {/* Description */}
          <m.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
          >
            जानसठ, बुढाना, पुरकाज़ी, खतौली, चरथावल और मोरना की हर खबर सबसे पहले।
          </m.p>

          {/* CTA Buttons */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <TrendingUp className="mr-2 h-5 w-5" /> ब्रेकिंग न्यूज़ देखें
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Send className="mr-2 h-5 w-5" /> खबर भेजें
            </Button>
          </m.div>

          {/* Stats */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-3 gap-8 max-w-md mx-auto"
          >
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-blue-600">50K+</div>
              <div className="text-sm text-gray-500">दैनिक पाठक</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-green-600">1000+</div>
              <div className="text-sm text-gray-500">समाचार</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-red-600">24/7</div>
              <div className="text-sm text-gray-500">LIVE</div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}

// Also export as named export for compatibility
export { HeroBanner }
