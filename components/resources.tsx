import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Download, Video, Users } from "lucide-react"
import Link from "next/link"

const resources = [
  {
    title: "Drop-Off Packages",
    description: "Complete messy play packages with all natural materials and detailed instructions for independent use at home.",
    icon: BookOpen,
    cta: "View Packages",
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Activity Guides",
    description: "Information about age-appropriate activities and developmental benefits of messy play experiences.",
    icon: Download,
    cta: "Learn More",
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Booking Information",
    description: "Details about mobile sessions, pop-up events, and how to book your messy play experience.",
    icon: Video,
    cta: "Book Now",
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Contact & Consultation",
    description: "Get in touch to discuss your child's needs and find the perfect messy play experience for your family.",
    icon: Users,
    cta: "Contact Me",
    color: "bg-orange-50 text-orange-600",
  },
]

export function Resources() {
  return (
    <section id="resources">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance">
            {"Services & "}
            <span className="text-primary">{"Resources"}</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            {
              "Choose from mobile sessions, pop-up events, or drop-off packages. All activities use natural, organic materials designed to support your child's development."
            }
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((resource, index) => {
            const IconComponent = resource.icon
            const linkMap: Record<string, string> = {
              "View Packages": "/#booking",
              "Learn More": "/#age-groups",
              "Book Now": "/#booking",
              "Contact Me": "/about#contact",
            }
            const resourceLink = linkMap[resource.cta] || "#"

            return (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader className="space-y-4">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full mx-auto ${resource.color}`}
                  >
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl">{resource.title}</CardTitle>
                  <CardDescription className="leading-relaxed">{resource.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={resourceLink}>
                    <Button variant="outline" className="w-full bg-transparent">
                      {resource.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-16 bg-primary/5 rounded-3xl p-8 lg:p-12 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h3 className="text-2xl lg:text-3xl font-bold">{"Ready to Book Your Messy Play Experience?"}</h3>
            <p className="text-lg text-muted-foreground">
              {
                "Contact me to discuss your child's needs and find the perfect messy play experience - whether it's a mobile session, pop-up event, or drop-off package."
              }
            </p>
            <Button size="lg" className="px-8" asChild>
              <Link href="/#booking">Book Now</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
