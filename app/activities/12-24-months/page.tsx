import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Smile, ArrowLeft, CheckCircle2, Sparkles } from "lucide-react"
import Link from "next/link"

export default function TwelveToTwentyFourMonthsPage() {
  const activities = [
    {
      title: "Sensory Bins",
      description: "Containers filled with rice, pasta, or water beads for scooping, pouring, and exploring.",
      benefits: ["Fine motor skills", "Sensory exploration", "Concentration", "Hand-eye coordination"],
      materials: ["Large container", "Rice or pasta", "Scoops and cups", "Small toys to hide"],
      duration: "20-30 minutes",
    },
    {
      title: "Stacking and Pouring",
      description: "Water play with cups, funnels, and containers for endless pouring fun.",
      benefits: ["Cause and effect", "Problem-solving", "Motor skills", "Mathematical concepts"],
      materials: ["Various sized cups", "Funnels", "Water table or tub", "Towels"],
      duration: "25-35 minutes",
    },
    {
      title: "Simple Art Projects",
      description: "Finger painting, stamping, and simple crafts with washable materials.",
      benefits: ["Creativity", "Self-expression", "Fine motor skills", "Color recognition"],
      materials: ["Washable paints", "Large paper", "Stamps", "Smocks"],
      duration: "20-30 minutes",
    },
    {
      title: "Musical Instruments",
      description: "Drums, shakers, and simple instruments for rhythm and sound exploration.",
      benefits: ["Rhythm development", "Auditory skills", "Gross motor skills", "Self-expression"],
      materials: ["Drums", "Shakers", "Bells", "Rhythm sticks"],
      duration: "15-25 minutes",
    },
    {
      title: "Playdough Exploration",
      description: "Soft, homemade playdough for squishing, rolling, and creating.",
      benefits: ["Hand strength", "Creativity", "Sensory input", "Focus"],
      materials: ["Homemade playdough", "Cookie cutters", "Rolling pins", "Safe tools"],
      duration: "20-30 minutes",
    },
    {
      title: "Nature Sensory Walk",
      description: "Outdoor exploration collecting leaves, sticks, and natural materials.",
      benefits: ["Gross motor skills", "Nature connection", "Vocabulary building", "Curiosity"],
      materials: ["Collection basket", "Outdoor space", "Magnifying glass", "Camera"],
      duration: "30-45 minutes",
    },
  ]

  const developmentalMilestones = [
    "Walking independently",
    "Beginning to run",
    "Climbing stairs with support",
    "Using simple words and gestures",
    "Following simple instructions",
    "Showing independence",
    "Exploring cause and effect",
    "Developing hand preference",
  ]

  const safetyTips = [
    "Supervise all activities closely",
    "Use non-toxic, washable materials",
    "Keep small objects out of reach",
    "Provide age-appropriate tools",
    "Create a safe, contained play space",
    "Be prepared for quick cleanup",
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-green-50 to-background py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/#age-groups">
            <Button variant="ghost" className="mb-8 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Age Groups
            </Button>
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600">
              <Smile className="h-10 w-10" />
            </div>
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-balance">12-24 Months Activities</h1>
              <p className="text-xl text-primary font-medium mt-2">Curious Investigators</p>
            </div>
          </div>

          <p className="text-xl text-muted-foreground text-pretty max-w-3xl leading-relaxed">
            Toddlers at this age are natural investigators! They love to explore how things work through hands-on
            experimentation. Our activities encourage curiosity, problem-solving, and motor skill development.
          </p>
        </div>
      </section>

      {/* Developmental Milestones */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Sparkles className="h-8 w-8 text-primary" />
              Developmental Milestones (12-24 Months)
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
              Book a session with our expert team and watch your toddler explore and learn!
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
