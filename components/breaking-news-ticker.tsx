"use client"

import { useEffect, useState } from "react"
import { m } from "framer-motion"

const breakingNews = [
  "जनसठ में किसानों का प्रदर्शन, फसल के उचित मूल्य की मांग",
  "खतौली में नया स्वास्थ्य केंद्र का उद्घाटन, स्थानीय लोगों को मिलेगी बेहतर सुविधा",
  "बुढाना में शिक्षा विभाग द्वारा नई पहल, छात्रों को मिलेंगे डिजिटल उपकरण",
  "पुरकाज़ी में सड़क निर्माण कार्य शुरू, यातायात में होगा सुधार",
  "मिरानपुर में सांस्कृतिक कार्यक्रम का आयोजन, बड़ी संख्या में लोगों ने लिया हिस्सा",
]

export function BreakingNewsTicker() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % breakingNews.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-red-600 py-3 overflow-hidden border-b border-red-700 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center">
          <div className="bg-white text-red-600 px-4 py-1 rounded-full text-sm font-bold mr-6 flex-shrink-0 shadow-sm">
            ब्रेकिंग न्यूज़
          </div>
          <div className="overflow-hidden flex-1 relative h-6">
            {breakingNews.map((news, index) => (
              <m.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: currentIndex === index ? 1 : 0,
                  y: currentIndex === index ? 0 : 20,
                }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 whitespace-nowrap text-white font-medium"
                style={{ display: currentIndex === index ? "block" : "none" }}
              >
                {news}
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
