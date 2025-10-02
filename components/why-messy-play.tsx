import { Card } from "@/components/ui/card"
import { Brain, Hand, Smile, Users2, Palette, Lightbulb } from "lucide-react"

export function WhyMessyPlay() {
  const benefits = [
    {
      icon: Brain,
      title: "Cognitive Development",
      description: "Enhances problem-solving skills, critical thinking, and understanding of cause and effect",
    },
    {
      icon: Hand,
      title: "Fine Motor Skills",
      description: "Strengthens hand-eye coordination and prepares little hands for writing and self-care tasks",
    },
    {
      icon: Smile,
      title: "Emotional Growth",
      description: "Builds confidence, reduces anxiety, and provides healthy outlets for self-expression",
    },
    {
      icon: Users2,
      title: "Social Skills",
      description: "Encourages sharing, cooperation, and communication with peers in a fun environment",
    },
    {
      icon: Palette,
      title: "Creativity & Imagination",
      description: "Sparks creative thinking and allows children to explore their artistic side freely",
    },
    {
      icon: Lightbulb,
      title: "Sensory Exploration",
      description: "Stimulates all five senses, crucial for brain development and learning",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Why Messy Play Matters</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Messy play is more than just fun—it's a crucial part of early childhood development with benefits that
              last a lifetime
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
