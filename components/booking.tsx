import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Users, Building2, Heart } from "lucide-react"
import Link from "next/link"

const bookingOptions = [
  {
    icon: Calendar,
    title: "Birthday Parties",
    description: "Make your child's special day unforgettable with our messy play birthday experiences",
    features: ["Age-appropriate activities", "All materials provided", "Easy cleanup", "2-hour sessions"],
    price: "Starting from $150",
    href: "/birthday-parties",
  },
  {
    icon: Users,
    title: "Special Events",
    description: "Perfect for playdates, family gatherings, or any celebration that needs extra fun",
    features: ["Customizable activities", "Group discounts available", "Flexible timing", "Indoor/outdoor options"],
    price: "Starting from $120",
    href: "/about#contact",
  },
  {
    icon: Heart,
    title: "Mom Retreats",
    description: "Relax and recharge while we keep your little ones engaged with supervised messy play",
    features: ["Extended sessions", "Quiet space for moms", "Healthy snacks included", "Professional supervision"],
    price: "Starting from $200",
    href: "/about#contact",
  },
  {
    icon: Building2,
    title: "Company Events",
    description: "Family-friendly corporate events that keep children entertained while parents network",
    features: ["Professional setup", "Corporate packages", "Team building activities", "Flexible locations"],
    price: "Contact for pricing",
    href: "/about#contact",
  },
]

export function Booking() {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Book Your Messy Play Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Give yourself the gift of free time while our expert team creates magical messy play experiences for your
            children. Perfect for busy moms who deserve a break!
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
          <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Give Yourself a Break?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our experienced team handles everything from setup to cleanup, so you can relax, socialize, or simply enjoy
            some well-deserved me-time while your children have the time of their lives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
              <a href="/about#contact">Schedule a Consultation</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/about#contact">View Our Gallery</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
