import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Users, Building2, Heart } from "lucide-react"
import Link from "next/link"

const bookingOptions = [
  {
    icon: Calendar,
    title: "Birthday Parties",
    description: "Make your child's special day unforgettable with messy play birthday experiences",
    features: ["Age-appropriate activities", "All natural materials provided", "Complete setup & cleanup", "Mobile service"],
    price: "Packages from €200",
    href: "/birthday-parties",
  },
  {
    icon: Users,
    title: "Mobile Sessions",
    description: "I come to you! Perfect for playdates, family gatherings, or regular sessions at your home or venue",
    features: ["Mobile service across Lisboa Region", "Age-specific activities", "Natural materials", "Flexible scheduling"],
    price: "Contact for pricing",
    href: "/about#contact",
  },
  {
    icon: Heart,
    title: "Pop-Up Events",
    description: "Join community messy play events at various locations throughout the Lisboa Region",
    features: ["Community events", "Age-appropriate groups", "Natural materials", "Social interaction"],
    price: "Event pricing varies",
    href: "/about#contact",
  },
  {
    icon: Building2,
    title: "Drop-Off Packages",
    description: "Take-home messy play packages with all materials and instructions for independent use",
    features: ["Complete activity kits", "Natural materials included", "Age-specific options", "Detailed instructions"],
    price: "Contact for pricing",
    href: "/about#contact",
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
          {bookingOptions.map((option, index) => {
            const IconComponent = option.icon
            return (
              <Card key={index} className="h-full hover:shadow-lg transition-shadow duration-300">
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
                    {option.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-primary">{option.price}</span>
                    {option.href.startsWith("/") ? (
                      <Link href={option.href}>
                        <Button size="sm" className="bg-primary hover:bg-primary/90">
                          Book Now
                        </Button>
                      </Link>
                    ) : (
                      <Button size="sm" className="bg-primary hover:bg-primary/90" asChild>
                        <a href={option.href}>Book Now</a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="bg-card rounded-2xl p-8 text-center border">
          <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Book Your Messy Play Experience?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            I handle everything from setup to cleanup, bringing developmentally-focused activities with natural materials
            directly to you. Whether it's a mobile session, pop-up event, or drop-off package, your child will enjoy
            age-appropriate messy play designed to support their development. Join us in small group sessions where mess
            is celebrated, development is supported, and parents connect with others navigating this beautiful, chaotic
            stage of life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
              <a href="/about#contact">Schedule a Consultation</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/about#contact">Contact Me</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
