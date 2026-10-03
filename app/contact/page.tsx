import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, Phone, Mail, CheckCircle2, MapPin } from "lucide-react"
import { CONTACT } from "@/lib/contact"

export const metadata: Metadata = {
  title: "Contact Happy Mess Makers - Book Messy Play in the Lisboa Region",
  description:
    "Message Floriane on WhatsApp, call or email to book a messy play birthday party, mobile session, pop-up event or drop-off package across the Lisboa Region.",
}

// What a parent should send so Floriane can answer in one go. Mirrors the fields the
// old enquiry form asked for, without collecting anything on the site itself.
const messageChecklist = [
  "Your child's age",
  "What you have in mind: a birthday party, mobile session, pop-up event or drop-off package",
  "Your preferred date",
  "Where you are in the Lisboa Region",
  "How many children, if it's a party",
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="bg-gradient-to-b from-primary/10 to-background py-12 sm:py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-balance">Get in Touch</h1>
              <p className="text-lg sm:text-xl text-muted-foreground text-pretty leading-relaxed">
                Ready to make a mess? Message me on WhatsApp, give me a call or send an email, and I'll help you
                plan the right messy play experience for your child.
              </p>
            </div>

            {/* Stacked, full-width, 56px-tall targets: this page is used one-handed on a phone. */}
            <div className="max-w-xl mx-auto mt-8 sm:mt-10 grid gap-3">
              <Button size="lg" className="h-14 w-full text-base" asChild>
                <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-5" />
                  Message on WhatsApp
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-14 w-full text-base bg-transparent" asChild>
                <a href={CONTACT.phoneHref}>
                  <Phone className="size-5" />
                  Call {CONTACT.phoneDisplay}
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-14 w-full text-base bg-transparent" asChild>
                <a href={CONTACT.emailHref}>
                  <Mail className="size-5" />
                  Send an Email
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-2">
              <Card className="border-2 border-primary/20">
                <CardContent className="p-6 space-y-4">
                  <h2 className="text-xl font-bold">What to include in your message</h2>
                  <ul className="space-y-3">
                    {messageChecklist.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary/20">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold">I come to you</h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Mobile sessions and parties happen at your home or hired venue anywhere across the Lisboa
                    Region, with natural materials, setup and cleanup all included.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Birthday party packages start from €200. Mobile sessions, pop-up events and drop-off packages
                    are priced on request.
                  </p>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/birthday-parties">See Birthday Party Packages</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
