import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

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
      <body className={`font-sans ${GeistSans.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
