import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, ArrowLeft, CheckCircle2, Sparkles } from "lucide-react"
import Link from "next/link"

export default function TwoToThreeYearsPage() {
  const activities = [
    {
      title: "Playdough Creations",
      description: "Advanced playdough activities with tools, molds, and creative challenges.",
      benefits: ["Fine motor skills", "Creativity", "Imagination", "Hand strength"],
      materials: ["Playdough", "Cookie cutters", "Rolling pins", "Plastic knives", "Beads"],
      duration: "30-40 minutes",
    },
    {
      title: "Pretend Cooking",
      description: "Kitchen play with real ingredients like flour, water, and safe utensils.",
      benefits: ["Imaginative play", "Life skills", "Measurement concepts", "Social skills"],
      materials: ["Play kitchen", "Real ingredients", "Mixing bowls", "Utensils", "Aprons"],
      duration: "30-45 minutes",
    },
    {
      title: "Building Blocks",
      description: "Complex building projects with various blocks and construction materials.",
      benefits: ["Spatial awareness", "Problem-solving", "Planning", "Creativity"],
      materials: ["Various blocks", "Building mat", "Small figures", "Blueprint cards"],
      duration: "25-40 minutes",
    },
    {
      title: "Story-Based Play",
      description: "Acting out favorite stories with props, costumes, and creative play.",
      benefits: ["Language development", "Imagination", "Social skills", "Memory"],
      materials: ["Story books", "Dress-up clothes", "Props", "Puppets"],
      duration: "30-45 minutes",
    },
    {
      title: "Paint Mixing",
      description: "Exploring color theory through mixing primary colors and creating art.",
      benefits: ["Color recognition", "Scientific thinking", "Creativity", "Fine motor skills"],
      materials: ["Primary color paints", "Mixing palette", "Brushes", "Paper", "Smocks"],
      duration: "30-40 minutes",
    },
    {
      title: "Obstacle Courses",
      description: "Indoor or outdoor courses with climbing, jumping, and balancing challenges.",
      benefits: ["Gross motor skills", "Balance", "Coordination", "Confidence"],
      materials: ["Cushions", "Tape", "Tunnels", "Balance beam", "Cones"],
      duration: "30-45 minutes",
    },
  ]

  const developmentalMilestones = [
    "Running and jumping confidently",
    "Speaking in sentences",
    "Playing pretend and role-playing",
    "Following multi-step instructions",
    "Showing empathy for others",
    "Developing friendships",
    "Expressing emotions verbally",
    "Showing increased independence",
  ]

  const safetyTips = [
    "Encourage independence while supervising",
    "Set clear boundaries for messy play",
    "Use age-appropriate tools and materials",
    "Teach cleanup as part of the activity",
    "Allow for creative expression",
    "Be patient with the mess",
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-orange-50 to-background py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/#age-groups">
            <Button variant="ghost" className="mb-8 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Age Groups
            </Button>
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-orange-100 text-orange-600">
              <Zap className="h-10 w-10" />
            </div>
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-balance">2-3 Years Activities</h1>
              <p className="text-xl text-primary font-medium mt-2">Creative Builders</p>
            </div>
          </div>

          <p className="text-xl text-muted-foreground text-pretty max-w-3xl leading-relaxed">
            At this age, children are bursting with creativity and imagination! Our activities encourage pretend play,
            storytelling, and creative expression while developing important social and language skills.
          </p>
        </div>
      </section>

      {/* Developmental Milestones */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Sparkles className="h-8 w-8 text-primary" />
              Developmental Milestones (2-3 Years)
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
              Book a session and watch your child's creativity soar through messy play!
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
