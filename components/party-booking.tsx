import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CONTACT_PATH } from "@/lib/contact"

// Replaces the untested party booking form: parents send the same details by
// WhatsApp or email from the contact page, nothing is collected on the site.
const steps = [
  {
    title: "Choose a package",
    text: "Pick THE MUD, THE SLIME, THE LITTLE MESS or THE BIG MESS, or tell me what you have in mind for a custom package.",
  },
  {
    title: "Send me the details",
    text: "Message me on WhatsApp or by email with your preferred date, the party location, the number of children and the birthday child's age.",
  },
  {
    title: "Secure your date",
    text: "A €100 non-refundable deposit secures your date, and the remaining balance is due on the day of the party.",
  },
]

const bookingTerms = [
  "€100 non-refundable deposit required to secure your date",
  "Remaining balance due on the day of the event",
  "10% Sunday surcharge applies",
  "Travel fees may apply depending on location",
]

export function PartyBooking() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-balance">How to Book Your Party</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Let's create an unforgettable messy play experience for your little one!
          </p>
        </div>

        <Card className="bg-white border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl text-primary text-center">Three Simple Steps</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <ol className="space-y-6">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex-shrink-0 w-9 h-9 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="bg-primary/10 rounded-lg p-4">
              <h4 className="font-semibold text-primary mb-2">Booking Terms:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                {bookingTerms.map((term) => (
                  <li key={term}>• {term}</li>
                ))}
              </ul>
            </div>

            <Button size="lg" className="w-full text-lg py-6" asChild>
              <Link href={CONTACT_PATH}>Get in Touch to Book</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
