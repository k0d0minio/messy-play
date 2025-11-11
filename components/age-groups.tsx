import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Baby, Smile, Zap, Rocket } from "lucide-react"
import Link from "next/link"

const ageGroups = [
  {
    title: "6-12 Months",
    subtitle: "Sensory Explorers",
    description: "Perfect for your baby's first messy play experiences! Safe, taste-friendly activities using natural, organic materials that stimulate the senses and support early sensory development. Through these hands-on experiences, babies develop their fine motor skills as they grasp, pinch, and manipulate different materials, building important neural pathways in their developing brain.",
    icon: Baby,
    activities: ["Edible natural finger paints", "Organic textured materials", "Natural water play", "Soft natural sensory objects"],
    color: "bg-blue-50 text-blue-600 border-blue-200",
  },
  {
    title: "12-24 Months",
    subtitle: "Curious Investigators",
    description: "Ideal for curious babies ready to explore! Hands-on activities with natural materials that encourage exploration and develop cause-and-effect understanding. Your baby will discover that squeezing a sponge makes water come out, or that mixing colors creates something entirely new—learning cause and effect in the most natural way possible while strengthening fine motor skills.",
    icon: Smile,
    activities: ["Natural sensory bins", "Organic stacking materials", "Natural material art", "Nature-based exploration"],
    color: "bg-green-50 text-green-600 border-green-200",
  },
  {
    title: "2-3 Years",
    subtitle: "Creative Builders",
    description: "Imaginative play with organic materials that develop creativity, language skills, social interaction, and problem-solving abilities.",
    icon: Zap,
    activities: ["Natural playdough", "Organic mud kitchen", "Natural building materials", "Story-based sensory play"],
    color: "bg-orange-50 text-orange-600 border-orange-200",
  },
  {
    title: "3-5 Years",
    subtitle: "Little Scientists",
    description: "Complex activities using natural materials that introduce scientific concepts, mathematical thinking, and collaborative problem-solving.",
    icon: Rocket,
    activities: ["Nature science experiments", "Organic garden projects", "Natural material challenges", "Collaborative group play"],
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
              "Age-specific activities designed to support developmental outcomes, using natural and organic materials that are safe, engaging, and tailored to your child's unique stage of growth."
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
                      {`Explore ${group.title} Activities`}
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
