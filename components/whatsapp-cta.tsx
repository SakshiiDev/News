import { Button } from "@/components/ui/button"
import { PhoneIcon as WhatsappIcon } from "lucide-react"

export function WhatsAppCTA() {
  return (
    <>
      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          className="rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
        >
          <WhatsappIcon className="h-6 w-6 mr-2" />
          WhatsApp ग्रुप ज्वाइन करें
        </Button>
      </div>

      {/* WhatsApp Section */}
      <section className="py-12 bg-gradient-to-r from-green-50 to-green-100">
        <div className="container px-4 mx-auto text-center">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-lg">
              <WhatsappIcon className="h-10 w-10 text-green-500" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-4">WhatsApp पर जुड़ें</h2>
            <p className="text-green-700 mb-6">
              हमारे WhatsApp ग्रुप से जुड़ें और अपने क्षेत्र की सबसे तेज़ खबरें पाएं। ब्रेकिंग न्यूज़, अपडेट्स और विशेष रिपोर्ट्स सीधे अपने फोन पर।
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white rounded-full">
                <WhatsappIcon className="h-5 w-5 mr-2" />
                मुख्य न्यूज़ ग्रुप ज्वाइन करें
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-green-500 text-green-600 hover:bg-green-50 rounded-full"
              >
                <WhatsappIcon className="h-5 w-5 mr-2" />
                स्थानीय अपडेट्स ग्रुप
              </Button>
            </div>
            <p className="text-sm text-green-600 mt-4">📱 10,000+ सदस्य पहले से जुड़े हुए हैं</p>
          </div>
        </div>
      </section>
    </>
  )
}
