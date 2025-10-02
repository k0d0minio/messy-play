import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Baby, Smile, Zap, Rocket } from "lucide-react"
import Link from "next/link"

const ageGroups = [
  {
    title: "6-12 Months",
    subtitle: "Sensory Explorers",
    description: "Safe, taste-friendly activities that stimulate the senses and support early development.",
    icon: Baby,
    activities: ["Edible finger paints", "Textured fabric books", "Water play mats", "Soft sensory balls"],
    color: "bg-blue-50 text-blue-600 border-blue-200",
  },
  {
    title: "12-24 Months",
    subtitle: "Curious Investigators",
    description: "Hands-on activities that encourage exploration, cause-and-effect learning, and motor skills.",
    icon: Smile,
    activities: ["Sensory bins", "Stacking and pouring", "Simple art projects", "Musical instruments"],
    color: "bg-green-50 text-green-600 border-green-200",
  },
  {
    title: "2-3 Years",
    subtitle: "Creative Builders",
    description: "Imaginative play activities that develop creativity, language skills, and social interaction.",
    icon: Zap,
    activities: ["Playdough creations", "Pretend cooking", "Building blocks", "Story-based play"],
    color: "bg-orange-50 text-orange-600 border-orange-200",
  },
  {
    title: "3-5 Years",
    subtitle: "Little Scientists",
    description: "Complex activities that introduce basic concepts in science, math, and problem-solving.",
    icon: Rocket,
    activities: ["Science experiments", "Garden projects", "Craft challenges", "Group activities"],
    color: "bg-purple-50 text-purple-600 border-purple-200",
  },
]

export function AgeGroups() {
  return (
    <section id="age-groups" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance">
            {"Perfect Activities for "}
            <span className="text-primary">{"Every Age"}</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            {
              "Our expert-curated activities are specifically designed for different developmental stages, ensuring your child gets the most out of every messy play experience."
            }
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ageGroups.map((group, index) => {
            const IconComponent = group.icon
            const slug = group.title.toLowerCase().replace(/\s+/g, "-")

            return (
              <Card
                key={index}
                className="relative overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader className="text-center space-y-4">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full mx-auto ${group.color}`}
                  >
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-xl">{group.title}</CardTitle>
                    <CardDescription className="font-medium text-primary">{group.subtitle}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-sm text-muted-foreground leading-relaxed">{group.description}</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">{"Popular Activities:"}</h4>
                    <ul className="space-y-1">
                      {group.activities.map((activity, activityIndex) => (
                        <li key={activityIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href={`/activities/${slug}`}>
                    <Button variant="outline" className="w-full bg-transparent">
                      {"Explore {group.title} Activities".replace("{group.title}", group.title)}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
