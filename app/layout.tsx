import type React from "react"
import type { Metadata } from "next"
import { Noto_Sans_Devanagari, Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MotionProvider } from "@/components/motion-provider"

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-sans-devanagari",
  display: "swap",
  weight: ["400", "500", "600", "700"],
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Muzaffarnagar Live - मुज़फ्फरनगर के दिल से ताज़ा खबरें",
  description: "मुज़फ्फरनगर जिले की सबसे विश्वसनीय और ताज़ा खबरें, वीडियो रिपोर्ट्स और स्थानीय समाचार",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="hi" suppressHydrationWarning>
      <body className={`${notoSansDevanagari.variable} ${inter.variable} font-noto-sans-devanagari`}>
        <MotionProvider>
          <div className="min-h-screen flex flex-col bg-white">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  )
}
