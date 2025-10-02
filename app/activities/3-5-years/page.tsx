import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Rocket, ArrowLeft, CheckCircle2, Sparkles } from "lucide-react"
import Link from "next/link"

export default function ThreeToFiveYearsPage() {
  const activities = [
    {
      title: "Science Experiments",
      description: "Simple experiments like volcano eruptions, color mixing, and sink or float tests.",
      benefits: ["Scientific thinking", "Hypothesis testing", "Observation skills", "Critical thinking"],
      materials: ["Baking soda", "Vinegar", "Food coloring", "Various objects", "Containers"],
      duration: "30-45 minutes",
    },
    {
      title: "Garden Projects",
      description: "Planting seeds, caring for plants, and exploring nature through hands-on gardening.",
      benefits: ["Responsibility", "Nature connection", "Patience", "Life science concepts"],
      materials: ["Seeds", "Soil", "Pots", "Watering can", "Garden tools"],
      duration: "30-60 minutes",
    },
    {
      title: "Craft Challenges",
      description: "Open-ended craft projects with recycled materials and creative problem-solving.",
      benefits: ["Creativity", "Problem-solving", "Planning", "Fine motor skills"],
      materials: ["Recycled materials", "Glue", "Tape", "Scissors", "Decorative items"],
      duration: "40-60 minutes",
    },
    {
      title: "Group Activities",
      description: "Collaborative projects and games that encourage teamwork and social skills.",
      benefits: ["Social skills", "Cooperation", "Communication", "Leadership"],
      materials: ["Large paper", "Group art supplies", "Building materials", "Game props"],
      duration: "45-60 minutes",
    },
    {
      title: "Cooking Projects",
      description: "Real cooking activities with measuring, mixing, and following recipes.",
      benefits: ["Math skills", "Following instructions", "Life skills", "Confidence"],
      materials: ["Simple recipes", "Ingredients", "Measuring tools", "Mixing bowls", "Aprons"],
      duration: "45-60 minutes",
    },
    {
      title: "Engineering Challenges",
      description: "Building bridges, towers, and structures with various materials and constraints.",
      benefits: ["Engineering thinking", "Problem-solving", "Spatial reasoning", "Persistence"],
      materials: ["Blocks", "Cardboard", "Tape", "Straws", "Challenge cards"],
      duration: "40-60 minutes",
    },
  ]

  const developmentalMilestones = [
    "Complex problem-solving abilities",
    "Advanced language and storytelling",
    "Understanding rules and fair play",
    "Developing reading and writing skills",
    "Showing interest in learning",
    "Building lasting friendships",
    "Understanding time concepts",
    "Demonstrating self-control",
  ]

  const safetyTips = [
    "Encourage independent exploration with guidance",
    "Teach proper tool usage and safety",
    "Allow for trial and error learning",
    "Support collaborative play",
    "Provide age-appropriate challenges",
    "Foster curiosity and questioning",
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-purple-50 to-background py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/#age-groups">
            <Button variant="ghost" className="mb-8 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Age Groups
            </Button>
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-purple-100 text-purple-600">
              <Rocket className="h-10 w-10" />
            </div>
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-balance">3-5 Years Activities</h1>
              <p className="text-xl text-primary font-medium mt-2">Little Scientists</p>
            </div>
          </div>

          <p className="text-xl text-muted-foreground text-pretty max-w-3xl leading-relaxed">
            Preschoolers are natural scientists and engineers! They ask endless questions and love to experiment. Our
            activities introduce STEM concepts through hands-on exploration and creative problem-solving.
          </p>
        </div>
      </section>

      {/* Developmental Milestones */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Sparkles className="h-8 w-8 text-primary" />
              Developmental Milestones (3-5 Years)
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
              Book a session and let your little scientist explore, experiment, and learn!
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
