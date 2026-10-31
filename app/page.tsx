import { MessageCircle, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ContactForm } from "@/components/contact-form"
import { AgeGroups } from "@/components/age-groups"
import { Activities } from "@/components/activities"
import { CONTACT } from "@/lib/contact"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <a href="#top" className="flex items-center gap-2.5">
            <img src="/mark.webp" alt="" width={44} height={32} className="h-8 w-auto" />
            <span className="text-lg sm:text-xl font-extrabold tracking-tight text-brand-navy">Happy Mess Makers</span>
          </a>
          <Button size="sm" className="h-10 bg-brand-green text-brand-navy hover:bg-brand-green/80" asChild>
            <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="size-4" />
              WhatsApp
            </a>
          </Button>
        </div>
      </header>

      <main id="top" className="flex-1">
        <section className="relative overflow-hidden py-16 sm:py-20 lg:py-28">
          {/* Paint blobs in the logo's colours, kept faint so the text stays easy to read. */}
          <div className="blob -top-24 -left-24 size-72 bg-brand-yellow/40" aria-hidden="true" />
          <div className="blob top-1/3 -right-32 size-96 bg-brand-sky/50" aria-hidden="true" />
          <div className="blob -bottom-32 left-1/3 size-80 bg-brand-pink/30" aria-hidden="true" />

          <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="space-y-6 order-2 lg:order-1">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl text-balance leading-[1.1]">
                  Messy play for little hands,{" "}
                  <span className="text-brand-blue">anywhere in the Lisboa region.</span>
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground text-pretty leading-relaxed">
                  Happy Mess Makers runs hands-on messy play sessions for children aged 6 months to 5 years.
                  Floriane brings natural materials to your home, your party or a pop-up near you, sets
                  everything up and takes the mess away afterwards.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button size="lg" className="h-14 text-base px-8 bg-brand-green text-brand-navy hover:bg-brand-green/80" asChild>
                    <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="size-5" />
                      Message on WhatsApp
                    </a>
                  </Button>
                  <Button size="lg" className="h-14 text-base px-8" asChild>
                    <a href="#contact">Send a message</a>
                  </Button>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-brand-yellow/40 via-brand-pink/30 to-brand-sky/50 p-4 sm:p-6">
                  <img
                    src="/happy-child-enjoying-messy-play-with-colorful-pain.jpg"
                    alt="A young child playing with colourful paint"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <AgeGroups />
        <Activities />

        <section id="contact" className="py-16 sm:py-20 bg-brand-yellow/15 scroll-mt-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto grid gap-10 lg:grid-cols-5 lg:gap-16">
              <div className="lg:col-span-2 space-y-6">
                <div className="space-y-3">
                  <h2 className="text-3xl lg:text-4xl text-balance">Get in touch</h2>
                  <p className="text-muted-foreground text-pretty leading-relaxed">
                    Tell me your child&apos;s age, what you have in mind and a date that suits you, and I&apos;ll
                    come back to you with the details.
                  </p>
                </div>
                <ul className="space-y-1">
                  <li>
                    <a
                      href={CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 py-2 font-semibold hover:text-brand-blue transition-colors"
                    >
                      <span className="flex size-9 items-center justify-center rounded-full bg-brand-green/30 text-brand-navy">
                        <MessageCircle className="size-4" />
                      </span>
                      WhatsApp {CONTACT.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a href={CONTACT.phoneHref} className="flex items-center gap-3 py-2 font-semibold hover:text-brand-blue transition-colors">
                      <span className="flex size-9 items-center justify-center rounded-full bg-brand-sky/40 text-brand-navy">
                        <Phone className="size-4" />
                      </span>
                      Call {CONTACT.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={CONTACT.emailHref}
                      className="flex items-center gap-3 py-2 font-semibold hover:text-brand-blue transition-colors break-all"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-coral/25 text-brand-navy">
                        <Mail className="size-4" />
                      </span>
                      {CONTACT.email}
                    </a>
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-3 relative rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-sm">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <img src="/mark.webp" alt="" width={33} height={24} className="h-6 w-auto" />
            <p>© {new Date().getFullYear()} Happy Mess Makers · Lisboa region</p>
          </div>
          <a href={CONTACT.emailHref} className="hover:text-brand-blue transition-colors">
            {CONTACT.email}
          </a>
        </div>
      </footer>
    </div>
  )
}
