import Image from "next/image"
import { AnimatedSection } from "@/components/animated-section"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <section className="relative py-16 md:py-24">
        <div className="absolute inset-0 z-0">
          <Image src="/placeholder.svg?height=1080&width=1920" alt="Muzaffarnagar" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/90 via-gray-900/90 to-gray-900/90" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">हम कौन हैं?</h1>
            <p className="text-xl text-gray-300">मुज़फ्फरनगर के हर कोने से खबरें लाने वाली आपकी अपनी टीम</p>
          </div>
        </div>
      </section>

      <AnimatedSection className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 border-l-4 border-yellow-500 pl-4">
                हमारा मिशन
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  मुज़फ्फरनगर लाइव का मिशन मुज़फ्फरनगर जिले के हर कोने से सटीक, निष्पक्ष और समयबद्ध समाचार प्रदान करना है। हम स्थानीय
                  मुद्दों, विकास कार्यों और समुदाय की उपलब्धियों पर विशेष ध्यान देते हैं।
                </p>
                <p>
                  हमारा लक्ष्य है कि जनसठ, बुढाना, पुरकाज़ी, खतौली, चरथावल, मोरना जैसे क्षेत्रों की आवाज़ को एक मंच प्रदान करना और
                  स्थानीय समुदायों को सशक्त बनाना।
                </p>
                <p>हम मानते हैं कि सही जानकारी लोकतंत्र का आधार है, और हमारी पत्रकारिता इसी सिद्धांत पर आधारित है।</p>
              </div>
            </div>
            <div className="relative h-80 rounded-lg overflow-hidden">
              <Image src="/placeholder.svg?height=600&width=800" alt="Our Mission" fill className="object-cover" />
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-12 md:py-16 bg-gray-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-12 text-center">हमारी टीम</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "अमित शर्मा",
                role: "संपादक",
                image: "/placeholder.svg?height=300&width=300",
              },
              {
                name: "प्रिया वर्मा",
                role: "वरिष्ठ पत्रकार",
                image: "/placeholder.svg?height=300&width=300",
              },
              {
                name: "राहुल सिंह",
                role: "वीडियो पत्रकार",
                image: "/placeholder.svg?height=300&width=300",
              },
              {
                name: "नेहा गुप्ता",
                role: "क्षेत्रीय संवाददाता",
                image: "/placeholder.svg?height=300&width=300",
              },
            ].map((member) => (
              <div key={member.name} className="text-center">
                <div className="relative h-48 w-48 mx-auto rounded-full overflow-hidden mb-4">
                  <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                </div>
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="text-gray-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 border-l-4 border-yellow-500 pl-4">
              हमारे मूल्य
            </h2>
            <div className="space-y-6">
              <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border-l-4 border-yellow-500">
                <h3 className="text-xl font-bold text-white mb-2">सत्यनिष्ठा</h3>
                <p className="text-gray-300">
                  हम हमेशा सच्चाई और ईमानदारी के साथ रिपोर्टिंग करते हैं। हमारी प्राथमिकता तथ्यों की सटीकता और विश्वसनीयता है।
                </p>
              </div>

              <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border-l-4 border-yellow-500">
                <h3 className="text-xl font-bold text-white mb-2">निष्पक्षता</h3>
                <p className="text-gray-300">
                  हम सभी पक्षों को समान रूप से प्रस्तुत करते हैं और किसी भी राजनीतिक या व्यावसायिक हित से प्रभावित नहीं होते।
                </p>
              </div>

              <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border-l-4 border-yellow-500">
                <h3 className="text-xl font-bold text-white mb-2">सामुदायिक सेवा</h3>
                <p className="text-gray-300">
                  हमारा उद्देश्य समुदाय की सेवा करना और स्थानीय मुद्दों को उजागर करके समाधान की दिशा में काम करना है।
                </p>
              </div>

              <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border-l-4 border-yellow-500">
                <h3 className="text-xl font-bold text-white mb-2">पारदर्शिता</h3>
                <p className="text-gray-300">
                  हम अपनी कार्यप्रणाली में पूरी तरह से पारदर्शी हैं और अपनी गलतियों को स्वीकार करने और सुधारने में विश्वास रखते हैं।
                </p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
