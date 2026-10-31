import { MessageCircle, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ContactForm } from "@/components/contact-form"
import { AgeGroups } from "@/components/age-groups"
import { Activities } from "@/components/activities"
import { CONTACT } from "@/lib/contact"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <a href="#top" className="text-xl sm:text-2xl font-bold text-primary">
            Happy Mess Makers
          </a>
          <Button size="sm" className="h-10" asChild>
            <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="size-4" />
              WhatsApp
            </a>
          </Button>
        </div>
      </header>

      <main id="top" className="flex-1">
        <section className="py-16 sm:py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance leading-tight">
                  Messy play for little hands,{" "}
                  <span className="text-primary">anywhere in the Lisboa region.</span>
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground text-pretty leading-relaxed">
                  Happy Mess Makers runs hands-on messy play sessions for children aged 6 months to 5 years.
                  Floriane brings natural materials to your home, your party or a pop-up near you, sets
                  everything up and takes the mess away afterwards.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button size="lg" className="h-14 text-base px-8" asChild>
                    <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="size-5" />
                      Message on WhatsApp
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="h-14 text-base px-8 bg-transparent" asChild>
                    <a href="#contact">Send a message</a>
                  </Button>
                </div>
              </div>
              <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 p-6 sm:p-8">
                <img
                  src="/happy-child-enjoying-messy-play-with-colorful-pain.jpg"
                  alt="A young child playing with colourful paint"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        <AgeGroups />
        <Activities />

        <section id="contact" className="py-16 sm:py-20 bg-primary/5 scroll-mt-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto grid gap-10 lg:grid-cols-5 lg:gap-16">
              <div className="lg:col-span-2 space-y-6">
                <div className="space-y-3">
                  <h2 className="text-3xl font-bold text-balance">Get in touch</h2>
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
                      className="flex items-center gap-3 py-2 hover:text-primary transition-colors"
                    >
                      <MessageCircle className="size-5 text-primary shrink-0" />
                      WhatsApp {CONTACT.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a href={CONTACT.phoneHref} className="flex items-center gap-3 py-2 hover:text-primary transition-colors">
                      <Phone className="size-5 text-primary shrink-0" />
                      Call {CONTACT.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={CONTACT.emailHref}
                      className="flex items-center gap-3 py-2 hover:text-primary transition-colors break-all"
                    >
                      <Mail className="size-5 text-primary shrink-0" />
                      {CONTACT.email}
                    </a>
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-3 relative rounded-2xl border border-border bg-background p-6 sm:p-8 shadow-sm">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Happy Mess Makers · Lisboa region</p>
          <a href={CONTACT.emailHref} className="hover:text-primary transition-colors">
            {CONTACT.email}
          </a>
        </div>
      </footer>
    </div>
  )
}
