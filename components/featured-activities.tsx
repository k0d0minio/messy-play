import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Users, Star } from "lucide-react"
import Link from "next/link"

const activities = [
  {
    title: "Natural Sensory Bins",
    description: "Organic materials exploration using natural textures to develop fine motor skills and sensory processing.",
    ageRange: "12-24 months",
    duration: "20-30 mins",
    difficulty: "Easy",
    rating: null,
    image: "/colorful-sensory-bin-with-rainbow-rice-and-pasta--.jpg",
    link: "/activities/12-24-months",
  },
  {
    title: "Natural Edible Paints",
    description: "Safe, organic edible paints made from natural ingredients, perfect for supporting early sensory development.",
    ageRange: "6-12 months",
    duration: "15-25 mins",
    difficulty: "Easy",
    rating: null,
    image: "/placeholder-sdo0q.png",
    link: "/activities/6-12-months",
  },
  {
    title: "Organic Mud Kitchen",
    description: "Outdoor cooking adventures with natural mud, organic materials, and leaves to develop imaginative play and motor skills.",
    ageRange: "2-5 years",
    duration: "45-60 mins",
    difficulty: "Medium",
    rating: null,
    image: "/placeholder-c8ml4.png",
    link: "/activities/2-3-years",
  },
  {
    title: "Natural Material Exploration",
    description: "Explore cause and effect using organic materials that introduce basic scientific concepts through hands-on discovery.",
    ageRange: "18 months-4 years",
    duration: "30-40 mins",
    difficulty: "Medium",
    rating: null,
    image: "/placeholder-1mf66.png",
    link: "/activities/12-24-months",
  },
]

export function FeaturedActivities() {
  return (
    <section id="activities" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance">
            {"Featured "}
            <span className="text-primary">{"Messy Play"}</span>
            {" Activities"}
          </h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            {
              "Activities using natural, organic materials designed to support specific developmental outcomes. Each experience combines sensory exploration with age-appropriate learning goals."
            }
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((activity, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-[4/3] overflow-hidden rounded-t-lg">
                <img
                  src={activity.image || "/placeholder.svg"}
                  alt={activity.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {activity.ageRange}
                  </Badge>
                  {activity.rating && (
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="text-sm font-medium">{activity.rating}</span>
                    </div>
                  )}
                </div>
                <CardTitle className="text-lg leading-tight">{activity.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">{activity.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {activity.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {activity.difficulty}
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                  asChild
                >
                  <Link href={activity.link}>View Activity</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="px-8" asChild>
            <a href="/#age-groups">View All Activities</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
