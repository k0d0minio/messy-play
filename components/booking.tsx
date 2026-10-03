import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Users, Building2, Heart } from "lucide-react"
import Link from "next/link"
import { CONTACT_PATH } from "@/lib/contact"

const bookingOptions = [
  {
    icon: Calendar,
    title: "Birthday Parties",
    description: "Make your child's special day unforgettable with messy play birthday experiences",
    features: ["Age-appropriate activities", "All natural materials provided", "Complete setup & cleanup", "Mobile service"],
    price: "Packages from €200",
    // The only card that navigates rather than converts: parents pick a package first.
    href: "/birthday-parties",
    cta: "View Packages",
  },
  {
    icon: Users,
    title: "Mobile Sessions",
    description: "I come to you! Perfect for playdates, family gatherings, or regular sessions at your home or venue",
    features: ["Mobile service across Lisboa Region", "Age-specific activities", "Natural materials", "Flexible scheduling"],
    price: "Contact for pricing",
    href: CONTACT_PATH,
    cta: "Get in Touch",
  },
  {
    icon: Heart,
    title: "Pop-Up Events",
    description: "Join community messy play events at various locations throughout the Lisboa Region",
    features: ["Community events", "Age-appropriate groups", "Natural materials", "Social interaction"],
    price: "Event pricing varies",
    href: CONTACT_PATH,
    cta: "Get in Touch",
  },
  {
    icon: Building2,
    title: "Drop-Off Packages",
    description: "Take-home messy play packages with all materials and instructions for independent use",
    features: ["Complete activity kits", "Natural materials included", "Age-specific options", "Detailed instructions"],
    price: "Contact for pricing",
    href: CONTACT_PATH,
    cta: "Get in Touch",
  },
]

export function Booking() {
  return (
    <section id="booking" className="py-16 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Book Your Messy Play Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Mobile messy play services, pop-up events, and drop-off packages across the Lisboa Region. Experience small
            group sessions in a relaxed environment where mess is celebrated, development is supported, and parents
            connect with others. Developmentally-focused activities using natural materials, designed to support your
            child's growth while giving you peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {bookingOptions.map((option) => {
            const IconComponent = option.icon
            return (
              <Card key={option.title} className="h-full hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{option.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base">{option.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {option.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {/* flex-wrap so the price and the button never squeeze each other on a narrow phone. */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-semibold text-primary">{option.price}</span>
                    <Button size="sm" className="bg-primary hover:bg-primary/90" asChild>
                      <Link href={option.href}>{option.cta}</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="bg-card rounded-2xl p-6 sm:p-8 text-center border">
          <h3 className="text-2xl font-bold text-foreground mb-4 text-balance">Ready to Book Your Messy Play Experience?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto text-pretty">
            I handle everything from setup to cleanup, bringing developmentally-focused activities with natural materials
            directly to you. Whether it's a mobile session, pop-up event, or drop-off package, your child will enjoy
            age-appropriate messy play designed to support their development.
          </p>
          <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90" asChild>
            <Link href={CONTACT_PATH}>Get in Touch</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
