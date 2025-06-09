"use client"

import { useEffect, useState } from "react"

export function NewsTicker() {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Sample breaking news items
  const breakingNews = [
    "मऊ में नई शिक्षा नीति का सफल क्रियान्वयन",
    "मिर्ज़ापुर में नया औद्योगिक क्षेत्र स्थापित",
    "बलिया में किसानों के लिए नई योजना का शुभारंभ",
    "पूर्वांचल में बाढ़ की स्थिति पर विशेष रिपोर्ट",
    "स्थानीय कलाकारों को मिला राष्ट्रीय पुरस्कार",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % breakingNews.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [breakingNews.length])

  return (
    <div className="bg-red-600 text-white py-2 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="flex items-center">
          <div className="bg-white text-red-600 px-3 py-1 rounded-full text-sm font-bold mr-4 flex-shrink-0">
            ब्रेकिंग न्यूज़
          </div>
          <div className="flex-1 overflow-hidden">
            <div
              className="whitespace-nowrap transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {breakingNews.map((news, index) => (
                <span key={index} className="inline-block w-full text-sm md:text-base">
                  {news}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
