import type React from "react"
import type { Metadata } from "next"
import { Nunito } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { RequestButton } from "../.icm/_system/request-button/RequestButton"
import "./globals.css"

// Rounded, friendly and legible at small sizes: the closest system-free match to the
// hand-painted letters in the logo without using a display face for body text.
const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Happy Mess Makers – Messy play in the Lisboa region",
  description:
    "Hands-on messy play sessions for children aged 6 months to 5 years, anywhere in the Lisboa region. Message Floriane on WhatsApp or send an enquiry.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${nunito.variable}`}>
        {children}
        <RequestButton />
        <Analytics />
      </body>
    </html>
  )
}
