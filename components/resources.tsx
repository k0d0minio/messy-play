import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Download, Video, Users } from "lucide-react"
import Link from "next/link"

const resources = [
  {
    title: "Free Activity Guides",
    description: "Downloadable PDFs with step-by-step instructions, safety tips, and learning objectives.",
    icon: BookOpen,
    cta: "Download Guides",
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Safety Checklists",
    description: "Comprehensive safety guidelines and age-appropriate material lists for worry-free play.",
    icon: Download,
    cta: "Get Checklists",
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Video Tutorials",
    description: "Watch expert demonstrations and get tips from experienced early childhood educators.",
    icon: Video,
    cta: "Watch Videos",
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Parent Community",
    description: "Connect with other parents, share experiences, and get support from our expert team.",
    icon: Users,
    cta: "Join Community",
    color: "bg-orange-50 text-orange-600",
  },
]

export function Resources() {
  return (
    <section id="resources" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance">
            {"Free "}
            <span className="text-primary">{"Resources"}</span>
            {" for Parents"}
          </h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            {
              "Everything you need to get started with confident, safe, and educational messy play at home or in your classroom."
            }
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((resource, index) => {
            const IconComponent = resource.icon
            const linkMap: Record<string, string> = {
              "Download Guides": "/resources/activity-guides",
              "Get Checklists": "/resources/safety-checklists",
              "Watch Videos": "/resources/video-tutorials",
              "Join Community": "/resources/community",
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
            <h3 className="text-2xl lg:text-3xl font-bold">{"Ready to Start Your Messy Play Journey?"}</h3>
            <p className="text-lg text-muted-foreground">
              {
                "Get instant access to our complete starter kit with 20 beginner-friendly activities, safety guides, and cleanup tips."
              }
            </p>
            <Button size="lg" className="px-8" asChild>
              <Link href="/resources/activity-guides">Get Your Free Starter Kit</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
