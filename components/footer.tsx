import Link from "next/link"
import { Facebook, Youtube, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-800 border-t border-gray-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="font-bold text-white">ML</span>
              </div>
              <div>
                <div className="flex items-baseline">
                  <span className="font-bold text-gray-900 text-xl">Muzaffarnagar</span>
                  <span className="font-bold text-red-600 text-xl ml-1">Live</span>
                </div>
                <div className="text-xs text-gray-500 -mt-1">मुज़फ्फरनगर की आवाज़</div>
              </div>
            </Link>
            <p className="text-gray-600 text-sm">
              मुज़फ्फरनगर जिले की सबसे विश्वसनीय और ताज़ा खबरें, वीडियो रिपोर्ट्स और स्थानीय समाचार
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="icon" className="text-gray-500 hover:text-blue-600 hover:bg-blue-50">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-500 hover:text-red-600 hover:bg-red-50">
                <Youtube className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-500 hover:text-green-600 hover:bg-green-50">
                <MessageCircle className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">त्वरित लिंक</h3>
            <div className="space-y-2">
              <Link href="/" className="block text-gray-600 hover:text-blue-600 text-sm transition-colors">
                मुख्य पृष्ठ
              </Link>
              <Link href="/videos" className="block text-gray-600 hover:text-blue-600 text-sm transition-colors">
                वीडियो
              </Link>
              <Link href="/categories" className="block text-gray-600 hover:text-blue-600 text-sm transition-colors">
                श्रेणियाँ
              </Link>
              <Link href="/national" className="block text-gray-600 hover:text-blue-600 text-sm transition-colors">
                राष्ट्रीय समाचार
              </Link>
            </div>
          </div>

          {/* Areas */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">प्रमुख क्षेत्र</h3>
            <div className="space-y-2">
              {["जनसठ", "बुढाना", "पुरकाज़ी", "खतौली", "चरथावल", "मोरना"].map((area) => (
                <Link
                  key={area}
                  href={`/areas/${area}`}
                  className="block text-gray-600 hover:text-blue-600 text-sm transition-colors"
                >
                  {area}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">संपर्क करें</h3>
            <div className="space-y-2 text-gray-600 text-sm">
              <p>मुज़फ्फरनगर, उत्तर प्रदेश</p>
              <p>ईमेल: contact@muzaffarnagarlive.com</p>
              <p>फोन: +91 98765 43210</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-300 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">© 2025 Muzaffarnagar Live. सभी अधिकार सुरक्षित।</p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <Link href="/privacy" className="text-gray-500 hover:text-blue-600 text-sm transition-colors">
              प्राइवेसी पॉलिसी
            </Link>
            <Link href="/terms" className="text-gray-500 hover:text-blue-600 text-sm transition-colors">
              नियम और शर्तें
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
