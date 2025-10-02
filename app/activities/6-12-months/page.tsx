import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Baby, ArrowLeft, CheckCircle2, Sparkles } from "lucide-react"
import Link from "next/link"

export default function SixToTwelveMonthsPage() {
  const activities = [
    {
      title: "Edible Finger Paints",
      description:
        "Safe, taste-friendly paints made from yogurt and food coloring. Perfect for babies who explore with their mouths.",
      benefits: ["Sensory exploration", "Fine motor skills", "Color recognition"],
      materials: ["Plain yogurt", "Food coloring", "Large paper", "Baby-safe smock"],
      duration: "15-20 minutes",
    },
    {
      title: "Textured Fabric Books",
      description: "Soft books with different textures like silk, velvet, and corduroy for tactile exploration.",
      benefits: ["Tactile development", "Visual stimulation", "Language development"],
      materials: ["Various fabric scraps", "Cardboard pages", "Non-toxic glue", "Ribbon"],
      duration: "10-15 minutes",
    },
    {
      title: "Water Play Mats",
      description: "Inflatable mats filled with water and floating toys for tummy time fun.",
      benefits: ["Tummy time engagement", "Visual tracking", "Cause and effect learning"],
      materials: ["Water play mat", "Warm water", "Floating toys", "Towels"],
      duration: "10-15 minutes",
    },
    {
      title: "Soft Sensory Balls",
      description: "Collection of different textured balls for grasping, rolling, and exploring.",
      benefits: ["Gross motor skills", "Hand-eye coordination", "Texture exploration"],
      materials: ["Various textured balls", "Soft play area", "Basket for storage"],
      duration: "15-20 minutes",
    },
    {
      title: "Bubble Sensory Play",
      description: "Gentle bubble play with baby-safe bubble solution for visual tracking and reaching.",
      benefits: ["Visual development", "Reaching and grasping", "Cause and effect"],
      materials: ["Baby-safe bubble solution", "Bubble wand", "Soft surface"],
      duration: "10-15 minutes",
    },
    {
      title: "Musical Shakers",
      description: "Homemade shakers filled with rice or beans for auditory exploration.",
      benefits: ["Auditory development", "Rhythm awareness", "Grasping skills"],
      materials: ["Small bottles", "Rice or beans", "Strong tape", "Colorful ribbons"],
      duration: "10-15 minutes",
    },
  ]

  const developmentalMilestones = [
    "Sitting up independently",
    "Reaching and grasping objects",
    "Exploring objects with mouth",
    "Beginning to crawl",
    "Responding to sounds and voices",
    "Developing hand-eye coordination",
  ]

  const safetyTips = [
    "Always supervise closely during messy play",
    "Use only edible, non-toxic materials",
    "Keep activities short (10-20 minutes)",
    "Ensure all materials are large enough to prevent choking",
    "Have cleanup supplies ready",
    "Watch for signs of tiredness or overstimulation",
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-background py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/#age-groups">
            <Button variant="ghost" className="mb-8 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Age Groups
            </Button>
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 text-blue-600">
              <Baby className="h-10 w-10" />
            </div>
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-balance">6-12 Months Activities</h1>
              <p className="text-xl text-primary font-medium mt-2">Sensory Explorers</p>
            </div>
          </div>

          <p className="text-xl text-muted-foreground text-pretty max-w-3xl leading-relaxed">
            Welcome to the wonderful world of sensory exploration! At this age, babies learn through all their senses.
            Our activities are designed to be safe, engaging, and developmentally appropriate for your little explorer.
          </p>
        </div>
      </section>

      {/* Developmental Milestones */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Sparkles className="h-8 w-8 text-primary" />
              Developmental Milestones (6-12 Months)
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {developmentalMilestones.map((milestone, index) => (
                <div key={index} className="flex items-start gap-3 bg-background p-4 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground">{milestone}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-12 text-center">Recommended Activities</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {activities.map((activity, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{activity.title}</CardTitle>
                  <CardDescription className="text-sm text-primary font-medium">
                    Duration: {activity.duration}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{activity.description}</p>

                  <div>
                    <h4 className="font-medium text-sm mb-2">Benefits:</h4>
                    <ul className="space-y-1">
                      {activity.benefits.map((benefit, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2">Materials Needed:</h4>
                    <ul className="space-y-1">
                      {activity.materials.map((material, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full flex-shrink-0" />
                          {material}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Tips */}
      <section className="py-16 bg-amber-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Safety First</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {safetyTips.map((tip, index) => (
                <div key={index} className="flex items-start gap-3 bg-background p-4 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold">Ready to Get Messy?</h2>
            <p className="text-lg text-muted-foreground">
              Book a session with our expert team and give your baby the gift of sensory exploration!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/birthday-parties">
                <Button size="lg" className="w-full sm:w-auto">
                  Book a Party
                </Button>
              </Link>
              <Link href="/#booking">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  View All Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
